-- Products table
create table products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price numeric(10,2) not null,
  category text not null,
  sizes text[] default '{}',
  colors text[] default '{}',
  images text[] default '{}',
  stock integer default 0,
  is_new boolean default false,
  is_featured boolean default false,
  sku text unique,
  created_at timestamp with time zone default now()
);

-- Orders table
create table orders (
  id uuid default gen_random_uuid() primary key,
  order_number text unique not null,
  full_name text not null,
  mobile text not null,
  email text,
  city text not null,
  area text not null,
  address text not null,
  postal_code text,
  order_note text,
  payment_method text default 'COD',
  status text default 'pending',
  subtotal numeric(10,2) not null,
  delivery_charge numeric(10,2) default 15,
  total numeric(10,2) not null,
  created_at timestamp with time zone default now()
);

-- Order items table
create table order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name text not null,
  product_image text,
  selected_size text,
  quantity integer not null,
  unit_price numeric(10,2) not null,
  total_price numeric(10,2) not null
);

-- Contact submissions
create table contact_submissions (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamp with time zone default now()
);

-- Subscribers
create table subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security but allow public reads on products
alter table products enable row level security;
create policy "Products are publicly readable" on products for select using (true);

alter table orders enable row level security;
create policy "Anyone can create orders" on orders for insert with check (true);

alter table order_items enable row level security;
create policy "Anyone can create order items" on order_items for insert with check (true);

alter table contact_submissions enable row level security;
create policy "Anyone can submit contact" on contact_submissions for insert with check (true);

alter table subscribers enable row level security;
create policy "Anyone can subscribe" on subscribers for insert with check (true);

-- If you're applying this to an existing project, you may need:
-- alter table contact_submissions add column if not exists subject text;
