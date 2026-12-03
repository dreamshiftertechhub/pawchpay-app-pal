# PawchPay Phase 2 — Implementation package (for one approval)

Branch: `work/pawchpay-stabilisation`. No payments, transfers, Paystack keys, publishing or APK.
No customer rows are deleted or overwritten. Nothing is dropped.

## Database (applied in this order)

**M1–M3 — Reconcile repo migrations (exact repo files, checked against live first)**
- `20261120140000_restrict_direct_wallet_mutations` — already live by hand; re-applying only re-states the same revoke/grant (no-op).
- `20261120150000_harden_profile_mutations` — not live; revokes client INSERT/UPDATE on profiles, grants UPDATE(full_name) only.
- `20261120160000_fix_transfer_reversal_history` — not live; reversal keeps the transfer reference in history (same signature and grants).
Before each, I re-read the live object; if it already matches, it is recorded, not re-run differently.

**M4 — Profile protection and narrower grants**
- Replace the profiles "own profile" ALL policy with: read own row, update own row. No client insert/delete.
- Clients may only change `full_name`. PawchPay ID (`account_number`) and `phone` become server-only.
- Remove all signed-out (anon) access to every public table.
- Signed-in users keep SELECT only on: profiles, wallets, transactions, payment_intents, transfer_requests, savings_goals, savings_contributions, beneficiaries.
- No client access at all to `transaction_security`, `paystack_events`, `login_codes`.
- Server (service role) keeps full access. Signup trigger is unaffected (runs as owner).

**M5 — Obsolete OTP functions**
- Revoke execute on `issue_login_code()` and `verify_login_code(text)` from everyone except the server. Functions kept for rollback.
- The 27 expired `login_codes` rows are kept untouched (no client can read them after M4). Deletion would be a separate approval.

**M6 — Savings deposit fix (duplicate protection kept)**
- Add nullable `savings_contributions.reference` (uuid) + unique index on (user_id, reference).
- New `fund_savings_goal_for_user(user, goal, amount, reference)`: locks wallet + goal, atomic debit/credit/contribution/history in one transaction.
  - Same reference + same goal + same amount → returns success, no second debit (safe retry).
  - Same reference, different details → "Savings reference already used" (409).
  - Insufficient balance / wrong goal → nothing changes.
- Old 3-input version is not dropped: its body is replaced to refuse with "Reference required", and only the server may call it.
- Server-only execute permission. Existing data: 0 contributions, so nothing is rewritten.

## Code
- Regenerate database types after M6.
- `src/routes/api/wallet/savings.ts` already sends `p_reference` and maps 409; adjust only if the typecheck requires it.
- Add a regression test for the savings duplicate/idempotent rules beside `scripts/pawch-ui.test.ts`.
- Record the migration-application rule in AGENTS.md.

## Tests after applying
1. Signed-in user updates own `full_name` → succeeds; `account_number`/`phone` update → refused.
2. Profile insert/delete as signed-in or signed-out → refused.
3. Signed-in/signed-out read of `transaction_security`, `paystack_events`, `login_codes` → refused.
4. Dashboard still loads balance, history, beneficiaries.
5. Savings: successful deposit; duplicate reference retry (no double debit); conflicting reuse (409); insufficient balance (no change).
6. Wallet balances still equal ledger totals; no negative balances.
7. Typecheck, production build, regression tests.
Tests that need a signed-in session run against a disposable test account only; wallet-changing tests use rolled-back transactions where possible. Anything I cannot execute is reported as not run.

## Rollback
Current definitions of the affected functions, policies and grants are saved before applying. Each step is reversible with a re-grant / restore-function migration; no user, wallet or ledger rows are removed.
