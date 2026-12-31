-- Likes and comments of the blog. Database "website", beside the other databases of the same Neon project.
-- The site connects as "website_app", which can only do what the grants below say.

create table likes (
  post text not null check (length(post) between 1 and 120),
  visitor uuid not null,
  liked_at timestamptz not null default now(),
  primary key (post, visitor)
);

create table comments (
  id bigint generated always as identity primary key,
  post text not null check (length(post) between 1 and 120),
  name text not null check (length(name) between 1 and 60),
  body text not null check (length(body) between 1 and 2000),
  status text not null default 'waiting' check (status in ('waiting', 'shown', 'hidden')),
  -- A keyed hash of the sender's address, only to stop floods. Never the address itself.
  sender text not null,
  written_at timestamptz not null default now()
);
create index comments_by_post on comments (post, status, written_at);
create index comments_by_sender on comments (sender, written_at);

revoke all on schema public from public;
grant usage on schema public to website_app;
grant select, insert, delete on likes to website_app;
grant select, insert on comments to website_app;
grant update (status) on comments to website_app;
