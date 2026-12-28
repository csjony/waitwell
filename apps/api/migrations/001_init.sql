create table locations (
  id                text primary key,
  slug              text not null unique,
  name              text not null,
  timezone          text not null,
  services          jsonb not null,
  staff_on_duty     int not null check (staff_on_duty between 1 and 20),
  open              boolean not null default true,
  arrive_within_min int not null default 10
);

create table tickets (
  id              uuid primary key,
  location_id     text not null references locations(id),
  code            text not null,
  name            text not null,
  party_size      int not null check (party_size between 1 and 12),
  service_id      text not null,
  phone           text,
  sms_consent     boolean not null default false,
  status          text not null check (status in ('waiting','notified','serving','done','no_show','left')),
  joined_at       bigint not null,
  notified_at     bigint,
  started_at      bigint,
  finished_at     bigint,
  queue_key       bigint not null,
  late_count      int not null default 0,
  secret_hash     text not null,
  idempotency_key text not null,
  version         int not null,
  unique (location_id, idempotency_key),
  -- A closed ticket never keeps a phone number.
  constraint phone_only_while_open check (phone is null or status in ('waiting','notified','serving'))
);
create index tickets_open on tickets (location_id, status) where status in ('waiting','notified','serving');
create index tickets_day on tickets (location_id, joined_at);

create table code_counters (location_id text not null, day date not null, n int not null, primary key (location_id, day));

create table service_stats (
  location_id text not null references locations(id),
  service_id  text not null,
  avg_minutes double precision not null,
  samples     int not null,
  primary key (location_id, service_id)
);

create table outbox (
  id         uuid primary key,
  ticket_id  uuid not null references tickets(id),
  channel    text not null,
  to_addr    text not null,
  body       text not null,
  created_at bigint not null,
  sent_at    bigint
);
