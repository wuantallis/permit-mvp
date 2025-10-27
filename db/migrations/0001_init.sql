create extension if not exists "uuid-ossp";

create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  role text check (role in ('owner','pro','designer','admin')) default 'owner',
  created_at timestamptz default timezone('utc', now())
);

create table if not exists orgs (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid references users(id)
);

create table if not exists memberships (
  user_id uuid references users(id) on delete cascade,
  org_id uuid references orgs(id) on delete cascade,
  role text not null,
  primary key (user_id, org_id)
);

create table if not exists jurisdictions (
  id uuid primary key,
  name text not null,
  code_family text,
  timezone text
);

create type project_scope as enum (
  'kitchen_remodel','bath_remodel','addition','service_upgrade','hvac_changeout','windows_doors','deck_patio','water_heater'
);

create type project_status as enum (
  'draft','intake','ready_to_submit','submitted','corrections','approved','closed'
);

create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references orgs(id),
  title text not null,
  address jsonb not null,
  jurisdiction_id uuid references jurisdictions(id),
  scope project_scope not null,
  status project_status default 'draft',
  created_by uuid references users(id),
  created_at timestamptz default timezone('utc', now()),
  updated_at timestamptz default timezone('utc', now())
);

create table if not exists requirements (
  id uuid primary key default uuid_generate_v4(),
  jurisdiction_id uuid references jurisdictions(id),
  scope text not null,
  key text not null,
  title text not null,
  description text,
  required boolean default true,
  validation jsonb,
  department text,
  sort_order int default 0,
  version int default 1
);

create type artifact_type as enum ('pdf','image','form','note');
create type artifact_status as enum ('missing','needs_fix','ok');

create table if not exists artifacts (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  requirement_id uuid references requirements(id) on delete cascade,
  type artifact_type not null,
  storage_path text,
  ai_parse jsonb,
  status artifact_status default 'missing',
  created_at timestamptz default timezone('utc', now()),
  updated_at timestamptz default timezone('utc', now())
);

create type check_result as enum ('pass','fail','warn');

create table if not exists checks (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  requirement_id uuid references requirements(id),
  result check_result,
  details jsonb,
  created_at timestamptz default timezone('utc', now()),
  created_by uuid references users(id)
);

create table if not exists review_comments (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  department text,
  comment_text text,
  mapped_requirement_id uuid references requirements(id),
  resolution_status text check (resolution_status in ('open','in_progress','resolved')) default 'open',
  created_at timestamptz default timezone('utc', now())
);

create type submission_method as enum ('email','portal','share_link','api');
create type submission_status as enum ('ready','sent','delivered','opened','accepted','rejected','corrections','closed');

create table if not exists submission_channels (
  id uuid primary key default uuid_generate_v4(),
  jurisdiction_id uuid references jurisdictions(id),
  method submission_method,
  endpoint text,
  notes text,
  enabled boolean default true,
  created_at timestamptz default timezone('utc', now())
);

create table if not exists submissions (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  jurisdiction_id uuid references jurisdictions(id),
  method submission_method,
  package_path text,
  package_sha256 text,
  status submission_status default 'sent',
  sent_by uuid references users(id),
  message_id text,
  share_token text,
  created_at timestamptz default timezone('utc', now())
);

create type delivery_event as enum ('queued','sent','bounced','delivered','opened','downloaded','acknowledged');

create table if not exists delivery_receipts (
  id uuid primary key default uuid_generate_v4(),
  submission_id uuid references submissions(id) on delete cascade,
  event delivery_event,
  meta jsonb,
  occurred_at timestamptz
);

create table if not exists authorizations (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  signer_name text,
  signer_email text,
  role text check (role in ('owner','agent')),
  signed_at timestamptz
);

alter table projects enable row level security;
alter table artifacts enable row level security;
alter table checks enable row level security;
alter table review_comments enable row level security;
alter table submissions enable row level security;
alter table delivery_receipts enable row level security;
alter table authorizations enable row level security;

create policy "project members access" on projects
  for select using (
    exists (
      select 1 from memberships m
      where m.org_id = projects.org_id
      and m.user_id = auth.uid()
    )
  );

create policy "project members mutate" on projects
  for all using (
    exists (
      select 1 from memberships m
      where m.org_id = projects.org_id
      and m.user_id = auth.uid()
    )
  );

create policy "artifacts scoped" on artifacts
  for all using (
    exists (
      select 1 from projects p
      join memberships m on m.org_id = p.org_id
      where p.id = artifacts.project_id
      and m.user_id = auth.uid()
    )
  );

create policy "checks scoped" on checks
  for all using (
    exists (
      select 1 from projects p
      join memberships m on m.org_id = p.org_id
      where p.id = checks.project_id
      and m.user_id = auth.uid()
    )
  );

create policy "comments scoped" on review_comments
  for all using (
    exists (
      select 1 from projects p
      join memberships m on m.org_id = p.org_id
      where p.id = review_comments.project_id
      and m.user_id = auth.uid()
    )
  );

create policy "submissions scoped" on submissions
  for all using (
    exists (
      select 1 from projects p
      join memberships m on m.org_id = p.org_id
      where p.id = submissions.project_id
      and m.user_id = auth.uid()
    )
  );

create policy "receipts scoped" on delivery_receipts
  for select using (
    exists (
      select 1 from submissions s
      join projects p on p.id = s.project_id
      join memberships m on m.org_id = p.org_id
      where s.id = delivery_receipts.submission_id
      and m.user_id = auth.uid()
    )
  );

create policy "authorizations scoped" on authorizations
  for all using (
    exists (
      select 1 from projects p
      join memberships m on m.org_id = p.org_id
      where p.id = authorizations.project_id
      and m.user_id = auth.uid()
    )
  );
