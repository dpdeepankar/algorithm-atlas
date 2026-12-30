DO $$
DECLARE
  v_before_from numeric;
  v_before_to numeric;
  v_average_paid numeric;
  v_above_average_count integer;
  v_null_amount_rejected boolean := false;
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

  -- The average must include all three retained students, including the
  -- student with no paid payment (whose total is zero).
  SELECT avg(total_paid)
    INTO v_average_paid
    FROM (
      SELECT s.student_id, coalesce(sum(p.amount), 0) AS total_paid
      FROM training.student s
      LEFT JOIN training.payment p
        ON p.student_id = s.student_id
       AND p.status = 'paid'
      GROUP BY s.student_id
    ) totals;

  IF v_average_paid <> 300 THEN
    RAISE EXCEPTION 'expected per-student paid average 300 including zero-payment students, got %', v_average_paid;
  END IF;

  SELECT count(*)
    INTO v_above_average_count
    FROM training.student s
   WHERE (SELECT coalesce(sum(p.amount), 0)
            FROM training.payment p
           WHERE p.student_id = s.student_id
             AND p.status = 'paid') > v_average_paid;

  IF v_above_average_count <> 1 THEN
    RAISE EXCEPTION 'expected one student above the zero-inclusive paid average, got %', v_above_average_count;
  END IF;

  SELECT balance INTO v_before_from FROM training.account WHERE account_id = 1;
  SELECT balance INTO v_before_to FROM training.account WHERE account_id = 2;

  BEGIN
    PERFORM training.transfer_funds(1, 2, 999999);
  EXCEPTION WHEN SQLSTATE 'P0001' THEN
    NULL;
  END;


  BEGIN
    PERFORM training.transfer_funds(1, 2, NULL);
  EXCEPTION WHEN SQLSTATE 'P0001' THEN
    v_null_amount_rejected := true;
  END;

  IF NOT v_null_amount_rejected THEN
    RAISE EXCEPTION 'transfer function accepted a NULL amount';
  END IF;

  IF (SELECT balance FROM training.account WHERE account_id = 1) IS DISTINCT FROM v_before_from
     OR (SELECT balance FROM training.account WHERE account_id = 2) IS DISTINCT FROM v_before_to THEN
    RAISE EXCEPTION 'failed transfer changed one or both balances';
  END IF;
END
$$;
