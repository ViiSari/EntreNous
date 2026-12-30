-- Projet dédié Entre Nous. Aucun client direct n'a accès à ces tables.
create table public.entre_nous_rooms (
  code text primary key check (code ~ '^[0-9]{4}$'),
  rev bigint not null default 0 check (rev >= 0),
  expires_at bigint not null,
  data text not null check (octet_length(data) <= 131072)
);
create index entre_nous_rooms_expires_idx on public.entre_nous_rooms(expires_at);
create table public.entre_nous_rate_limits (
  key text primary key check (key ~ '^[0-9a-f]{64}$'),
  count integer not null check (count > 0),
  expires_at bigint not null
);
create index entre_nous_rate_expires_idx on public.entre_nous_rate_limits(expires_at);
alter table public.entre_nous_rooms enable row level security;
alter table public.entre_nous_rate_limits enable row level security;
revoke all on table public.entre_nous_rooms, public.entre_nous_rate_limits from public, anon, authenticated;
grant select,insert,update,delete on table public.entre_nous_rooms, public.entre_nous_rate_limits to service_role;
create function public.entre_nous_rate_increment(p_key text,p_expires_at bigint)
returns integer language sql security invoker set search_path = '' as $$
 insert into public.entre_nous_rate_limits as rl(key,count,expires_at) values (p_key,1,p_expires_at)
 on conflict (key) do update set count = rl.count+1
 returning count;
$$;
revoke all on function public.entre_nous_rate_increment(text,bigint) from public,anon,authenticated;
grant execute on function public.entre_nous_rate_increment(text,bigint) to service_role;
