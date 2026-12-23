create table if not exists meals(id bigint generated always as identity primary key,device_id text not null,kalori int,skor int,ringkasan text,created_at timestamptz default now());
create table if not exists user_data(device_id text primary key,data jsonb not null,updated_at timestamptz default now());
alter table meals enable row level security;
alter table user_data enable row level security;

create or replace function get_user_data(p_device text) returns jsonb language sql security definer set search_path = public as
$$ select data from user_data where device_id = p_device $$;

create or replace function save_user_data(p_device text, p_data jsonb) returns void language plpgsql security definer set search_path = public as
$$ begin
  if p_device !~ '^[a-zA-Z0-9-]{8,40}$' then raise exception 'device tidak valid'; end if;
  insert into user_data(device_id, data, updated_at) values (p_device, p_data, now())
  on conflict (device_id) do update set data = excluded.data, updated_at = now();
end $$;

create or replace function add_meal(p_device text, p_kalori int, p_skor int, p_ringkasan text) returns void language plpgsql security definer set search_path = public as
$$ begin
  if p_device !~ '^[a-zA-Z0-9-]{8,40}$' then raise exception 'device tidak valid'; end if;
  insert into meals(device_id, kalori, skor, ringkasan) values (p_device, p_kalori, p_skor, p_ringkasan);
end $$;

revoke all on function get_user_data(text), save_user_data(text, jsonb), add_meal(text, int, int, text) from public;
grant execute on function get_user_data(text), save_user_data(text, jsonb), add_meal(text, int, int, text) to anon, authenticated, service_role;
