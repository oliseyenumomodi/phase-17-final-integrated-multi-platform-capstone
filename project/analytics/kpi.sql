CREATE VIEW v_request_kpis AS
SELECT
  date_trunc('month', created_at) AS month,
  count(*) AS requests_created,
  count(*) FILTER (WHERE status IN ('COMPLETED','CLOSED')) AS completed_requests,
  count(*) FILTER (
    WHERE first_response_at IS NULL
      AND created_at < now() - interval '8 hours'
  ) AS response_at_risk,
  avg(extract(epoch FROM (first_response_at - created_at)) / 60)
    FILTER (WHERE first_response_at IS NOT NULL) AS average_first_response_minutes,
  avg(extract(epoch FROM (completed_at - created_at)) / 3600)
    FILTER (WHERE completed_at IS NOT NULL) AS average_completion_hours
FROM service_requests
GROUP BY date_trunc('month', created_at);
