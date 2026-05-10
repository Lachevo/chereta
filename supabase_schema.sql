-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE (Linked to Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text unique not null,
  full_name text,
  avatar_url text,
  rating numeric(3,2) default 5.0,
  total_sales integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. CATEGORIES TABLE
create table public.categories (
  id uuid default uuid_generate_v4() primary key,
  name text unique not null,
  slug text unique not null,
  icon text,
  description text,
  color text default '#0047FF',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. PRODUCTS (AUCTIONS) TABLE
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  seller_id uuid references public.profiles(id) on delete cascade not null,
  category_slug text references public.categories(slug) on delete restrict not null,
  title text not null,
  description text not null,
  condition text not null,
  location text not null,
  images text[] not null default '{}',
  starting_price numeric not null,
  current_bid numeric not null,
  bid_count integer default 0 not null,
  end_time timestamp with time zone not null,
  featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  constraint starting_price_positive check (starting_price >= 0),
  constraint current_bid_valid check (current_bid >= starting_price)
);

-- 4. BIDS TABLE
create table public.bids (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  bidder_id uuid references public.profiles(id) on delete cascade not null,
  amount numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Insert initial categories
insert into public.categories (name, slug, icon) values 
  ('Vehicles', 'vehicles', '🚗'),
  ('Electronics', 'electronics', '📱'),
  ('Home & Garden', 'home-garden', '🏠'),
  ('Fashion', 'fashion', '👗'),
  ('Sports & Outdoors', 'sports-outdoors', '⚽'),
  ('Art & Collectibles', 'art-collectibles', '🎨'),
  ('Industrial', 'industrial', '🏗️'),
  ('Books & Media', 'books-media', '📚'),
  ('Jewelry & Watches', 'jewelry-watches', '💎'),
  ('Gaming', 'gaming', '🎮'),
  ('Baby & Kids', 'baby-kids', '🍼'),
  ('Auto Parts', 'auto-parts', '🔧');

-- SECURITY & ROW LEVEL SECURITY (RLS)

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.bids enable row level security;

-- Profiles Policies
create policy "Public profiles are viewable by everyone."
  on profiles for select using (true);
create policy "Users can insert their own profile."
  on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile."
  on profiles for update using (auth.uid() = id);

-- Categories Policies
create policy "Categories are viewable by everyone."
  on categories for select using (true);

-- Products Policies
create policy "Products are viewable by everyone."
  on products for select using (true);
create policy "Authenticated users can create products"
  on products for insert to authenticated with check (auth.uid() = seller_id);
create policy "Sellers can update their own products"
  on products for update to authenticated using (auth.uid() = seller_id);
create policy "Sellers can delete their own products"
  on products for delete to authenticated using (auth.uid() = seller_id);

-- Bids Policies
create policy "Bids are viewable by everyone."
  on bids for select using (true);
create policy "Authenticated users can place bids"
  on bids for insert to authenticated with check (auth.uid() = bidder_id);

-- FUNCTION TO HANDLE NEW USER SIGNUPS
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

-- Trigger to automatically create profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
