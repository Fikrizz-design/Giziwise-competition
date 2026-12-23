create table meals(id bigint generated always as identity primary key,device_id text not null,kalori int,skor int,ringkasan text,created_at timestamptz default now());
create index on meals(device_id);

create table if not exists user_data(device_id text primary key,data jsonb not null,updated_at timestamptz default now());
alter table meals enable row level security;
alter table user_data enable row level security;
