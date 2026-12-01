import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { corsPreflightResponse, errorResponse, HttpError, json, requireUser } from "@/lib/wallet-auth.server";
import { assertPaymentsEnabled, listBanks, paymentsEnabled, resolveAccount } from "@/lib/paystack.server";

const Body = z.object({ accountNumber: z.string().regex(/^\d{10}$/), bankCode: z.string().regex(/^[0-9A-Za-z]{2,10}$/) });

export const Route = createFileRoute("/api/wallet/resolve-account")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => corsPreflightResponse(request),
      GET: async ({ request }) => {
        try {
          await requireUser(request);
          // Payments switched off is an expected state, not an error: answer normally with no banks.
          if (!paymentsEnabled()) return json({ banks: [], unavailable: true }, 200, request);
          return json({ banks: await listBanks() }, 200, request);
        } catch (e) {
          return errorResponse(e, request);
        }
      },
      POST: async ({ request }) => {
        try {
          assertPaymentsEnabled();
          await requireUser(request);
          const parsed = Body.safeParse(await request.json().catch(() => null));
          if (!parsed.success) throw new HttpError(400, "Enter a 10-digit account number and choose a bank.");
          const name = await resolveAccount(parsed.data.accountNumber, parsed.data.bankCode);
          return json({ accountName: name }, 200, request);
        } catch (e) {
          return errorResponse(e, request);
        }
      },
    },
  },
});
