-- A text that fails is tried again, later each time, and dropped after five tries or once the
-- customer no longer needs it.
alter table outbox add column attempts int not null default 0;
alter table outbox add column next_try bigint not null default 0;
alter table outbox add column dropped_at bigint;
create index outbox_pending on outbox (created_at) where sent_at is null and dropped_at is null;
create index outbox_ticket on outbox (ticket_id);

-- The table now keeps a hash of the join key, which can open a ticket.
update tickets set idempotency_key = encode(sha256(convert_to(idempotency_key, 'UTF8')), 'hex');
