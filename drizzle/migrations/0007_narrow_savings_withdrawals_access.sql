REVOKE ALL ON public.savings_withdrawals FROM anon, authenticated;
GRANT SELECT ON public.savings_withdrawals TO authenticated;
GRANT ALL ON public.savings_withdrawals TO service_role;