DO $$
DECLARE
  v_before_from numeric;
  v_before_to numeric;
BEGIN
  -- Lab 2 inserts a fourth test student and then deliberately deletes that
  -- same row. The stable fixture therefore contains the original three.
  IF (SELECT count(*) FROM training.student) <> 3 THEN
    RAISE EXCEPTION 'expected three retained students after labs 1 and 2';
  END IF;
  IF (SELECT count(*) FROM training.enrolment) <> 3 THEN
    RAISE EXCEPTION 'expected three enrolment rows';
  END IF;
  IF (SELECT count(*) FROM training.payment_audit WHERE payment_id = 1 AND old_status = 'paid' AND new_status = 'refunded') <> 1 THEN
    RAISE EXCEPTION 'payment status trigger did not record exactly one transition';
  END IF;
  IF (SELECT sum(balance) FROM training.account) <> 1500 THEN
    RAISE EXCEPTION 'successful transfer did not preserve total balance';
  END IF;

  SELECT balance INTO v_before_from FROM training.account WHERE account_id = 1;
  SELECT balance INTO v_before_to FROM training.account WHERE account_id = 2;

  BEGIN
    PERFORM training.transfer_funds(1, 2, 999999);
  EXCEPTION WHEN SQLSTATE 'P0001' THEN
    NULL;
  END;

  IF (SELECT balance FROM training.account WHERE account_id = 1) IS DISTINCT FROM v_before_from
     OR (SELECT balance FROM training.account WHERE account_id = 2) IS DISTINCT FROM v_before_to THEN
    RAISE EXCEPTION 'failed transfer changed one or both balances';
  END IF;
END
$$;
