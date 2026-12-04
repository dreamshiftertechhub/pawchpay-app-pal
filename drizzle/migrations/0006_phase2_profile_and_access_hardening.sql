REVOKE ALL ON FUNCTION public.wallet_credit(NUMERIC, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.wallet_debit(NUMERIC, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.wallet_credit(NUMERIC, TEXT, TEXT, TEXT, TEXT) TO service_role;
GRANT EXECUTE ON FUNCTION public.wallet_debit(NUMERIC, TEXT, TEXT, TEXT, TEXT) TO service_role;

CREATE OR REPLACE FUNCTION public.reverse_transfer_by_reference(p_reference text, p_reason text DEFAULT 'Transfer reversed')
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE tr public.transfer_requests%ROWTYPE;
BEGIN
  SELECT * INTO tr FROM public.transfer_requests WHERE reference = p_reference FOR UPDATE;
  IF tr.id IS NULL OR tr.reversed_at IS NOT NULL OR tr.status = 'success' THEN RETURN; END IF;
  UPDATE public.wallets SET balance = balance + tr.amount WHERE user_id = tr.user_id;
  UPDATE public.transfer_requests SET status='reversed', reversed_at=now(), updated_at=now() WHERE id=tr.id;
  UPDATE public.transactions SET status='failed' WHERE user_id=tr.user_id AND note=p_reference AND kind='transfer';
  INSERT INTO public.transactions(user_id,kind,title,category,amount,direction,status,note)
  VALUES(tr.user_id,'reversal','Transfer reversal','Money in',tr.amount,'in','success',p_reference);
END; $$;
REVOKE ALL ON FUNCTION public.reverse_transfer_by_reference(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reverse_transfer_by_reference(text, text) TO service_role;

REVOKE ALL ON public.beneficiaries, public.login_codes, public.payment_intents, public.paystack_events,
  public.profiles, public.savings_contributions, public.savings_goals, public.transaction_security,
  public.transactions, public.transfer_requests, public.wallets FROM anon, authenticated;
GRANT SELECT ON public.beneficiaries, public.payment_intents, public.profiles, public.savings_contributions,
  public.savings_goals, public.transactions, public.transfer_requests, public.wallets TO authenticated;
GRANT UPDATE (full_name) ON public.profiles TO authenticated;
GRANT ALL ON public.beneficiaries, public.login_codes, public.payment_intents, public.paystack_events,
  public.profiles, public.savings_contributions, public.savings_goals, public.transaction_security,
  public.transactions, public.transfer_requests, public.wallets TO service_role;

DROP POLICY IF EXISTS "own profile" ON public.profiles;
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT TO authenticated USING ((select auth.uid()) = id);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE TO authenticated USING ((select auth.uid()) = id) WITH CHECK ((select auth.uid()) = id);

REVOKE ALL ON FUNCTION public.issue_login_code() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.verify_login_code(text) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.fund_savings_goal_for_user(p_user_id uuid, p_goal_id uuid, p_amount numeric)
RETURNS numeric LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN RAISE EXCEPTION 'Reference required'; END; $$;
REVOKE ALL ON FUNCTION public.fund_savings_goal_for_user(uuid,uuid,numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.fund_savings_goal_for_user(uuid,uuid,numeric) TO service_role;