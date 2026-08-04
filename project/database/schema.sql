CREATE TYPE request_status AS ENUM (
  'OPEN','TRIAGED','ASSIGNED','ACCEPTED',
  'IN_PROGRESS','COMPLETED','CLOSED','CANCELLED'
);

CREATE TABLE organisations (
  organisation_id text PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE sites (
  site_id text PRIMARY KEY,
  organisation_id text NOT NULL REFERENCES organisations(organisation_id),
  name text NOT NULL,
  address_label text NOT NULL
);

CREATE TABLE technicians (
  technician_id text PRIMARY KEY,
  display_name text NOT NULL,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE service_requests (
  request_id text PRIMARY KEY,
  organisation_id text NOT NULL REFERENCES organisations(organisation_id),
  site_id text NOT NULL REFERENCES sites(site_id),
  customer_id text NOT NULL,
  asset_id text,
  summary text NOT NULL CHECK(length(trim(summary)) >= 5),
  priority text NOT NULL CHECK(priority IN ('LOW','NORMAL','HIGH','URGENT')),
  status request_status NOT NULL DEFAULT 'OPEN',
  assigned_technician_id text REFERENCES technicians(technician_id),
  version integer NOT NULL DEFAULT 1 CHECK(version > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  first_response_at timestamptz,
  completed_at timestamptz
);

CREATE TABLE request_status_events (
  event_id bigserial PRIMARY KEY,
  request_id text NOT NULL REFERENCES service_requests(request_id),
  from_status request_status,
  to_status request_status NOT NULL,
  actor_type text NOT NULL,
  actor_id text NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE completion_evidence (
  evidence_id text PRIMARY KEY,
  request_id text NOT NULL REFERENCES service_requests(request_id),
  technician_id text NOT NULL REFERENCES technicians(technician_id),
  client_request_id text NOT NULL UNIQUE,
  note text NOT NULL,
  media_reference text,
  captured_at timestamptz NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX service_requests_status_idx ON service_requests(status);
CREATE INDEX service_requests_site_idx ON service_requests(site_id);
CREATE INDEX status_events_request_time_idx ON request_status_events(request_id, occurred_at);
