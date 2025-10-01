const products = [
    // Jewelry
    { name: 'Diamond Studs', price: 2500, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1618354691229-2b5c1b7e1d3a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Emerald Necklace', price: 4200, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Gold Bracelet', price: 1800, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Pearl Drop Earrings', price: 2100, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Ruby Ring', price: 3300, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1618354691229-2b5c1b7e1d3a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Sapphire Pendant', price: 2900, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
  
    // Watches
    { name: 'Chrono Steel Watch', price: 5200, category: 'Watches', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Rose Gold Watch', price: 6100, category: 'Watches', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Leather Strap Watch', price: 4300, category: 'Watches', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Minimalist Dial Watch', price: 3900, category: 'Watches', image: 'https://images.unsplash.com/photo-1618354691229-2b5c1b7e1d3a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Diamond Bezel Watch', price: 7500, category: 'Watches', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Vintage Timepiece', price: 6800, category: 'Watches', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
  
    // Handbags
    { name: 'Crocodile Leather Bag', price: 8400, category: 'Handbags', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Velvet Clutch', price: 3200, category: 'Handbags', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Gold Chain Tote', price: 5600, category: 'Handbags', image: 'https://images.unsplash.com/photo-1618354691229-2b5c1b7e1d3a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Pearl Handle Purse', price: 4700, category: 'Handbags', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Silk Mini Bag', price: 3900, category: 'Handbags', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Monogram Satchel', price: 5100, category: 'Handbags', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
  
    // Footwear
    { name: 'Italian Leather Loafers', price: 4200, category: 'Footwear', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Suede Heels', price: 3800, category: 'Footwear', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Gold Buckle Boots', price: 4900, category: 'Footwear', image: 'https://images.unsplash.com/photo-1618354691229-2b5c1b7e1d3a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Velvet Slippers', price: 3100, category: 'Footwear', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Crystal Sandals', price: 4500, category: 'Footwear', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Luxury Sneakers', price: 3700, category: 'Footwear', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
  
    // Fragrances
    { name: 'Oud Royale', price: 6200, category: 'Fragrances', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Amber Noir', price: 5400, category: 'Fragrances', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q=80' },
    { name: 'Santal Bloom', price: 4700, category: 'Fragrances', image: 'https://images.unsplash.com/photo-1618354691229-2b5c1b7e1d3a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Velvet Musk', price: 3900, category: 'Fragrances', image: 'https://images.unsplash.com/photo-1600185365000-3f2f3b8e9f3e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Rose Elixir', price: 5100, category: 'Fragrances', image: 'https://images.unsplash.com/photo-1587049352846-4a2f5e3b9c3f?auto=format&fit=crop&w=400&q

