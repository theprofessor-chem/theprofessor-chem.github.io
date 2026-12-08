-- ذا بروفيسور — جداول النتائج والصلاحيات (Supabase)
-- شغّل هذا الملف مرة واحدة من: Supabase Dashboard → SQL Editor → New query → Run

-- 1) ملفات الطلاب (اسم المستخدم + الدور)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null,
  role text not null default 'student',
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;

-- دالة مساعدة تمنع التكرار اللانهائي في السياسات
create or replace function public.is_admin() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);

drop policy if exists "admin reads all profiles" on public.profiles;
create policy "admin reads all profiles" on public.profiles for select using (public.is_admin());

-- إنشاء ملف تلقائي عند التسجيل، والاسم من بيانات التسجيل
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- 2) جدول النتائج
create table if not exists public.results (
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  username text,
  student_name text,
  lesson text,
  kind text,
  score int,
  total int,
  pct int,
  answers jsonb,
  created_at timestamptz default now()
);
alter table public.results enable row level security;

drop policy if exists "student inserts own" on public.results;
create policy "student inserts own" on public.results for insert with check (auth.uid() = user_id);

drop policy if exists "student reads own" on public.results;
create policy "student reads own" on public.results for select using (auth.uid() = user_id);

drop policy if exists "admin reads all results" on public.results;
create policy "admin reads all results" on public.results for select using (public.is_admin());

create index if not exists results_created_idx on public.results (created_at desc);
create index if not exists results_user_idx on public.results (user_id);

-- 3) بعد ما تسجّل حسابك من صفحة auth.html مرة واحدة، خلّي حسابك أدمن:
-- update public.profiles set role = 'admin' where username = 'ahmed';
