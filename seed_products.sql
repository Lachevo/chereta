-- SEED SCRIPT FOR MOCK PRODUCTS
-- Run this in your Supabase SQL Editor to populate your database with initial products.

DO $$
DECLARE
  v_seller_id uuid;
BEGIN
  -- 1. Grab the first available user from the auth.users table
  -- We must use a real user because products require a valid seller profile
  SELECT id INTO v_seller_id FROM auth.users LIMIT 1;
  
  IF v_seller_id IS NULL THEN
    RAISE EXCEPTION 'No users found! You must create an account on the frontend (http://localhost:3000/login?mode=signup) first before running this script.';
  END IF;

  -- 2. Insert Mock Products using the found user as the seller
  INSERT INTO public.products (seller_id, title, description, condition, location, category_slug, starting_price, current_bid, bid_count, end_time, featured, images)
  VALUES
    (v_seller_id, '2021 Toyota RAV4 XLE', 'Excellent condition, single owner, fully serviced. Perfect family SUV with great mileage and safety features.', 'like-new', 'Addis Ababa', 'vehicles', 2500000, 2750000, 12, now() + interval '2 days', true, ARRAY['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'MacBook Pro M2 Max', '14-inch, 32GB RAM, 1TB SSD. Pristine condition with AppleCare+ active until 2025. Box and original charger included.', 'like-new', 'Addis Ababa', 'electronics', 180000, 195000, 8, now() + interval '5 hours', true, ARRAY['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'Vintage Persian Rug', 'Authentic hand-woven Persian rug. 8x10 feet. Beautiful geometric patterns with natural dyes. Recently professionally cleaned.', 'good', 'Addis Ababa', 'home-garden', 45000, 45000, 0, now() + interval '5 days', false, ARRAY['https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'Rolex Submariner Date', 'Ref 116610LN. Complete set with box and papers. Excellent condition with minor desk diving marks on the clasp.', 'good', 'Addis Ababa', 'jewelry-watches', 650000, 720000, 24, now() + interval '12 hours', true, ARRAY['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'Sony PlayStation 5', 'Disc edition. Includes two DualSense controllers and three games (Spider-Man 2, God of War, FIFA 24).', 'like-new', 'Addis Ababa', 'gaming', 45000, 48500, 15, now() + interval '1 day', false, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'Canon EOS R5 Body', 'Mirrorless camera body only. Shutter count < 5000. Mint condition, used mostly for video in studio environment.', 'like-new', 'Addis Ababa', 'electronics', 185000, 210000, 18, now() + interval '3 days', true, ARRAY['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'Antique Wood Dining Table', 'Solid mahogany dining table from the 1920s. Seats 8. Shows beautiful patina and minor wear consistent with age.', 'fair', 'Addis Ababa', 'home-garden', 25000, 32000, 6, now() + interval '4 days', false, ARRAY['https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80']),
    
    (v_seller_id, 'Trek Fuel EX 8 Mountain Bike', '2022 model, size Large. Upgraded tubeless tires and pedals. Minor scratches on the frame from normal trail use.', 'good', 'Addis Ababa', 'sports-outdoors', 120000, 120000, 0, now() + interval '6 days', false, ARRAY['https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&q=80']);

END $$;
