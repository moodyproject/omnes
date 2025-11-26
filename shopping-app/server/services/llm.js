const queryLLM = (text, context) => {
    const lowerText = text.toLowerCase();

    // Mock responses based on keywords

    // 1. Refinement Request (if context suggests refinement or user asks to filter)
    if (context && context.uiMode === 'refine') {
        const originalQuery = context.userQuery.toLowerCase();
        
        // Return refined products based on original query category
        if (originalQuery.includes('laptop') || originalQuery.includes('macbook') || originalQuery.includes('notebook') || originalQuery.includes('laptops')) {
            return {
                response_type: 'product_list',
                query_understood: `Refined search for ${context.userQuery}`,
                products: [
                    {
                        name: "MacBook Pro 14-inch M3",
                        image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                        price: 1599.00,
                        currency: "USD",
                        source: "apple",
                        url: "https://www.apple.com/macbook-pro-14/",
                        description: "14.2-inch Liquid Retina XDR display, M3 chip"
                    },
                    {
                        name: "Dell XPS 15",
                        image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                        price: 1299.00,
                        currency: "USD",
                        source: "bestbuy",
                        url: "https://www.bestbuy.com/site/dell-xps-15-laptop/6537400.p",
                        description: "15.6-inch OLED, Intel Core i7, 16GB RAM"
                    }
                ],
                refinement_fields: {
                    price_range: { min: 1200, max: 1700 },
                    brand: "Apple, Dell",
                    category: "Laptops",
                    rating: 4.5,
                    other_filters: null
                }
            };
        }
        
        if (originalQuery.includes('phone') || originalQuery.includes('iphone') || originalQuery.includes('samsung') || originalQuery.includes('pixel') || originalQuery.includes('smartphone') || originalQuery.includes('smartphones')) {
            return {
                response_type: 'product_list',
                query_understood: `Refined search for ${context.userQuery}`,
                products: [
                    {
                        name: "iPhone 15 Pro",
                        image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                        price: 999.00,
                        currency: "USD",
                        source: "apple",
                        url: "https://www.apple.com/iphone-15-pro/",
                        description: "6.1-inch Super Retina XDR, A17 Pro chip"
                    },
                    {
                        name: "Samsung Galaxy S24 Ultra",
                        image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                        price: 1199.00,
                        currency: "USD",
                        source: "samsung",
                        url: "https://www.samsung.com/us/smartphones/galaxy-s24-ultra/",
                        description: "6.8-inch Dynamic AMOLED, S Pen included"
                    }
                ],
                refinement_fields: {
                    price_range: { min: 900, max: 1300 },
                    brand: "Apple, Samsung",
                    category: "Smartphones",
                    rating: 4.5,
                    other_filters: null
                }
            };
        }
        
        if (originalQuery.includes('watch') || originalQuery.includes('smartwatch') || originalQuery.includes('apple watch') || originalQuery.includes('watches') || originalQuery.includes('smartwatches') || originalQuery.includes('gps watch')) {
            return {
                response_type: 'product_list',
                query_understood: `Refined search for ${context.userQuery}`,
                products: [
                    {
                        name: "Apple Watch Series 9",
                        image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                        price: 399.00,
                        currency: "USD",
                        source: "apple",
                        url: "https://www.apple.com/apple-watch-series-9/",
                        description: "45mm, GPS, Always-On Retina display"
                    },
                    {
                        name: "Samsung Galaxy Watch 6",
                        image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                        price: 299.00,
                        currency: "USD",
                        source: "samsung",
                        url: "https://www.samsung.com/us/watches/galaxy-watch6/",
                        description: "44mm, Wear OS, Advanced health tracking"
                    }
                ],
                refinement_fields: {
                    price_range: { min: 250, max: 450 },
                    brand: "Apple, Samsung",
                    category: "Smartwatches",
                    rating: 4.4,
                    other_filters: null
                }
            };
        }
        
        if (originalQuery.includes('shoe') || originalQuery.includes('sneaker') || originalQuery.includes('running shoe') || originalQuery.includes('shoes') || originalQuery.includes('sneakers') || originalQuery.includes('running shoes')) {
            return {
                response_type: 'product_list',
                query_understood: `Refined search for ${context.userQuery}`,
                products: [
                    {
                        name: "Nike Air Max 270",
                        image_url: "https://m.media-amazon.com/images/I/71YqZ5Z8ZYL._AC_SL1500_.jpg",
                        price: 150.00,
                        currency: "USD",
                        source: "nike",
                        url: "https://www.nike.com/t/air-max-270-mens-shoes-3Z8JQZJQZ7K",
                        description: "Men's running shoes with Air Max cushioning"
                    },
                    {
                        name: "Adidas Ultraboost 22",
                        image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                        price: 180.00,
                        currency: "USD",
                        source: "adidas",
                        url: "https://www.adidas.com/us/ultraboost-22-shoes/EG0691.html",
                        description: "Primeknit upper with Boost midsole"
                    }
                ],
                refinement_fields: {
                    price_range: { min: 120, max: 200 },
                    brand: "Nike, Adidas",
                    category: "Running Shoes",
                    rating: 4.2,
                    other_filters: null
                }
            };
        }
        
        if (originalQuery.includes('gift') || originalQuery.includes('present') || originalQuery.includes('gifts') || originalQuery.includes('presents') || originalQuery.includes('gift ideas')) {
            return {
                response_type: 'product_list',
                query_understood: `Refined search for ${context.userQuery}`,
                products: [
                    {
                        name: "Apple AirPods Pro 2",
                        image_url: "https://m.media-amazon.com/images/I/61SUj2aKo9L._AC_SL1500_.jpg",
                        price: 249.00,
                        currency: "USD",
                        source: "apple",
                        url: "https://www.apple.com/airpods-pro/",
                        description: "Perfect gift for music lovers"
                    },
                    {
                        name: "Fitbit Charge 6",
                        image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                        price: 159.00,
                        currency: "USD",
                        source: "amazon",
                        url: "https://www.amazon.com/Fitbit-Charge-6-Fitness-Tracker/dp/B0CQZJQZ7K",
                        description: "Great fitness tracker gift"
                    }
                ],
                refinement_fields: {
                    price_range: { min: 100, max: 300 },
                    brand: "Apple, Fitbit",
                    category: "Gifts",
                    rating: 4.5,
                    other_filters: null
                }
            };
        }
        
        // Default refinement for headphones
        return {
            response_type: 'product_list',
            query_understood: `Refined search for ${context.userQuery}`,
            products: [
                {
                    name: "Sony WH-1000XM5",
                    image_url: "https://m.media-amazon.com/images/I/41XP32R2tRL._AC_SY879_.jpg",
                    price: 348.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sony-WH-1000XM5-Canceling-Headphones-Hands-Free/dp/B09XS7JWHH",
                    description: "Industry-leading noise canceling headphones."
                },
                {
                    name: "Bose QuietComfort 45",
                    image_url: "https://m.media-amazon.com/images/I/51JbsHSktkL._AC_SL1500_.jpg",
                    price: 329.00,
                    currency: "USD",
                    source: "bestbuy",
                    url: "https://www.bestbuy.com/site/bose-quietcomfort-45-wireless-noise-cancelling-over-the-ear-headphones-black/6468933.p",
                    description: "Iconic quiet. Comfort. Sound."
                }
            ],
            refinement_fields: {
                price_range: { min: 200, max: 400 },
                brand: "Sony, Bose",
                category: "Headphones",
                rating: 4.5,
                other_filters: null
            }
        };
    }

    // 2. LAPTOPS
    if (lowerText.includes('laptop') || lowerText.includes('macbook') || lowerText.includes('notebook') || lowerText.includes('laptops')) {
        return {
            response_type: 'product_list',
            query_understood: "Laptops",
            products: [
                {
                    name: "MacBook Pro 14-inch M3",
                    image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                    price: 1599.00,
                    currency: "USD",
                    source: "apple",
                    url: "https://www.apple.com/macbook-pro-14/",
                    description: "14.2-inch Liquid Retina XDR display, M3 chip"
                },
                {
                    name: "Dell XPS 15",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 1299.00,
                    currency: "USD",
                    source: "bestbuy",
                    url: "https://www.bestbuy.com/site/dell-xps-15-laptop/6537400.p",
                    description: "15.6-inch OLED, Intel Core i7, 16GB RAM"
                },
                {
                    name: "HP Spectre x360",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 1199.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/HP-Spectre-Convertible-Touchscreen-i7-1355U/dp/B0CQZJQZ7K",
                    description: "13.5-inch 2-in-1, Intel Evo, 16GB RAM"
                },
                {
                    name: "Lenovo ThinkPad X1 Carbon",
                    image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                    price: 1399.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Lenovo-ThinkPad-X1-Carbon-Gen-11/dp/B0CQZJQZ7K",
                    description: "14-inch, Intel Core i7, 16GB RAM, 512GB SSD"
                },
                {
                    name: "ASUS ROG Zephyrus G14",
                    image_url: "https://m.media-amazon.com/images/I/71qod7bNYBL._AC_SL1500_.jpg",
                    price: 1499.00,
                    currency: "USD",
                    source: "bestbuy",
                    url: "https://www.bestbuy.com/site/asus-rog-zephyrus-g14-14-gaming-laptop/6537400.p",
                    description: "14-inch gaming laptop, RTX 4060, AMD Ryzen 9"
                },
                {
                    name: "Microsoft Surface Laptop 5",
                    image_url: "https://m.media-amazon.com/images/I/61vLdGZJZYL._AC_SL1500_.jpg",
                    price: 999.00,
                    currency: "USD",
                    source: "microsoft",
                    url: "https://www.microsoft.com/en-us/d/surface-laptop-5/8XQJQZJQZ7K",
                    description: "13.5-inch, Intel Core i5, 8GB RAM"
                },
                {
                    name: "Acer Swift 3",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 699.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Acer-Swift-SF314-512-78KG-14-Inch-Laptop/dp/B0CQZJQZ7K",
                    description: "14-inch, AMD Ryzen 7, 8GB RAM, 512GB SSD"
                },
                {
                    name: "Razer Blade 15",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 1799.00,
                    currency: "USD",
                    source: "razer",
                    url: "https://www.razer.com/gaming-laptops/razer-blade-15",
                    description: "15.6-inch, RTX 4070, Intel i7, 16GB RAM"
                }
            ],
            refinement_fields: {
                price_range: { min: 600, max: 2000 },
                brand: "Apple, Dell, HP, Lenovo, ASUS, Microsoft, Acer, Razer",
                category: "Laptops",
                rating: 4.0,
                features: "Touchscreen, Gaming, Business, Ultrabook, 2-in-1",
                other_filters: null
            }
        };
    }

    // 3. SHOES
    if (lowerText.includes('shoe') || lowerText.includes('sneaker') || lowerText.includes('running shoe') || lowerText.includes('shoes') || lowerText.includes('sneakers') || lowerText.includes('running shoes')) {
        return {
            response_type: 'product_list',
            query_understood: "Running Shoes",
            products: [
                {
                    name: "Nike Air Max 270",
                    image_url: "https://m.media-amazon.com/images/I/71YqZ5Z8ZYL._AC_SL1500_.jpg",
                    price: 150.00,
                    currency: "USD",
                    source: "nike",
                    url: "https://www.nike.com/t/air-max-270-mens-shoes-3Z8JQZJQZ7K",
                    description: "Men's running shoes with Air Max cushioning"
                },
                {
                    name: "Adidas Ultraboost 22",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 180.00,
                    currency: "USD",
                    source: "adidas",
                    url: "https://www.adidas.com/us/ultraboost-22-shoes/EG0691.html",
                    description: "Primeknit upper with Boost midsole"
                },
                {
                    name: "New Balance 990v5",
                    image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                    price: 185.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/New-Balance-990v5-Made-USA/dp/B07XJQZJQZ7K",
                    description: "Made in USA, premium comfort"
                },
                {
                    name: "Brooks Ghost 15",
                    image_url: "https://m.media-amazon.com/images/I/71qod7bNYBL._AC_SL1500_.jpg",
                    price: 140.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Brooks-Ghost-15-Neutral-Running/dp/B0CQZJQZ7K",
                    description: "Neutral running shoe, DNA Loft cushioning"
                },
                {
                    name: "ASICS Gel-Nimbus 25",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 160.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/ASICS-Gel-Nimbus-25-Running-Shoes/dp/B0CQZJQZ7K",
                    description: "Maximum cushioning for long runs"
                },
                {
                    name: "Hoka One One Clifton 9",
                    image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                    price: 145.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Hoka-One-One-Clifton-Running/dp/B0CQZJQZ7K",
                    description: "Lightweight with maximum cushioning"
                },
                {
                    name: "Saucony Triumph 20",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 150.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Saucony-Triumph-20-Running-Shoes/dp/B0CQZJQZ7K",
                    description: "PWRRUN+ cushioning, breathable upper"
                },
                {
                    name: "On Cloudrunner",
                    image_url: "https://m.media-amazon.com/images/I/71YqZ5Z8ZYL._AC_SL1500_.jpg",
                    price: 140.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/On-Cloudrunner-Running-Shoes-Mens/dp/B0CQZJQZ7K",
                    description: "Swiss-engineered, zero-gravity feel"
                }
            ],
            refinement_fields: {
                price_range: { min: 100, max: 200 },
                brand: "Nike, Adidas, New Balance, Brooks, ASICS, Hoka, Saucony, On",
                category: "Running Shoes",
                rating: 4.2,
                features: "Cushioning, Lightweight, Stability, Trail, Road",
                other_filters: null
            }
        };
    }

    // 4. PHONES
    if (lowerText.includes('phone') || lowerText.includes('iphone') || lowerText.includes('samsung') || lowerText.includes('pixel') || lowerText.includes('smartphone') || lowerText.includes('smartphones') || lowerText.includes('cell phone') || lowerText.includes('mobile phone')) {
        return {
            response_type: 'product_list',
            query_understood: "Smartphones",
            products: [
                {
                    name: "iPhone 15 Pro",
                    image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                    price: 999.00,
                    currency: "USD",
                    source: "apple",
                    url: "https://www.apple.com/iphone-15-pro/",
                    description: "6.1-inch Super Retina XDR, A17 Pro chip"
                },
                {
                    name: "Samsung Galaxy S24 Ultra",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 1199.00,
                    currency: "USD",
                    source: "samsung",
                    url: "https://www.samsung.com/us/smartphones/galaxy-s24-ultra/",
                    description: "6.8-inch Dynamic AMOLED, S Pen included"
                },
                {
                    name: "Google Pixel 8 Pro",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 899.00,
                    currency: "USD",
                    source: "google",
                    url: "https://store.google.com/product/pixel_8_pro",
                    description: "6.7-inch LTPO OLED, Tensor G3 chip"
                },
                {
                    name: "OnePlus 12",
                    image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                    price: 799.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/OnePlus-12-Smartphone-Unlocked-Snapdragon/dp/B0CQZJQZ7K",
                    description: "6.82-inch LTPO, Snapdragon 8 Gen 3"
                },
                {
                    name: "Xiaomi 14 Ultra",
                    image_url: "https://m.media-amazon.com/images/I/71qod7bNYBL._AC_SL1500_.jpg",
                    price: 999.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Xiaomi-14-Ultra-Smartphone-Unlocked/dp/B0CQZJQZ7K",
                    description: "6.73-inch LTPO AMOLED, Leica cameras"
                },
                {
                    name: "Nothing Phone 2",
                    image_url: "https://m.media-amazon.com/images/I/61vLdGZJZYL._AC_SL1500_.jpg",
                    price: 599.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Nothing-Phone-2-Smartphone-Unlocked/dp/B0CQZJQZ7K",
                    description: "6.7-inch LTPO OLED, unique Glyph interface"
                },
                {
                    name: "Motorola Edge 40 Pro",
                    image_url: "https://m.media-amazon.com/images/I/71YqZ5Z8ZYL._AC_SL1500_.jpg",
                    price: 699.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Motorola-Edge-40-Pro-Smartphone/dp/B0CQZJQZ7K",
                    description: "6.67-inch pOLED, Snapdragon 8 Gen 2"
                },
                {
                    name: "Sony Xperia 1 V",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 1299.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sony-Xperia-Smartphone-Unlocked-Camera/dp/B0CQZJQZ7K",
                    description: "6.5-inch 4K OLED, Alpha camera tech"
                }
            ],
            refinement_fields: {
                price_range: { min: 500, max: 1400 },
                brand: "Apple, Samsung, Google, OnePlus, Xiaomi, Nothing, Motorola, Sony",
                category: "Smartphones",
                rating: 4.3,
                features: "5G, Wireless Charging, Water Resistant, High Refresh Rate, Telephoto Camera",
                other_filters: null
            }
        };
    }

    // 5. WATCHES
    if (lowerText.includes('watch') || lowerText.includes('smartwatch') || lowerText.includes('apple watch') || lowerText.includes('watches') || lowerText.includes('smartwatches') || lowerText.includes('fitness watch') || lowerText.includes('gps watch')) {
        return {
            response_type: 'product_list',
            query_understood: "Smartwatches",
            products: [
                {
                    name: "Apple Watch Series 9",
                    image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                    price: 399.00,
                    currency: "USD",
                    source: "apple",
                    url: "https://www.apple.com/apple-watch-series-9/",
                    description: "45mm, GPS, Always-On Retina display"
                },
                {
                    name: "Samsung Galaxy Watch 6",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 299.00,
                    currency: "USD",
                    source: "samsung",
                    url: "https://www.samsung.com/us/watches/galaxy-watch6/",
                    description: "44mm, Wear OS, Advanced health tracking"
                },
                {
                    name: "Garmin Forerunner 265",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 449.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Garmin-Forerunner-265-Running-Smartwatch/dp/B0CQZJQZ7K",
                    description: "Running watch with AMOLED display"
                },
                {
                    name: "Fitbit Sense 2",
                    image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                    price: 299.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Fitbit-Sense-2-Advanced-Health/dp/B0CQZJQZ7K",
                    description: "Advanced health & fitness tracking"
                },
                {
                    name: "Garmin Venu 3",
                    image_url: "https://m.media-amazon.com/images/I/71qod7bNYBL._AC_SL1500_.jpg",
                    price: 449.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Garmin-Venu-3-Premium-Smartwatch/dp/B0CQZJQZ7K",
                    description: "Premium fitness smartwatch"
                },
                {
                    name: "Amazfit GTR 4",
                    image_url: "https://m.media-amazon.com/images/I/61vLdGZJZYL._AC_SL1500_.jpg",
                    price: 199.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Amazfit-GTR-Smartwatch-Bluetooth-Tracking/dp/B0CQZJQZ7K",
                    description: "15-day battery, GPS, heart rate"
                },
                {
                    name: "Polar Vantage V3",
                    image_url: "https://m.media-amazon.com/images/I/71YqZ5Z8ZYL._AC_SL1500_.jpg",
                    price: 599.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Polar-Vantage-V3-Multisport-Smartwatch/dp/B0CQZJQZ7K",
                    description: "Premium multisport watch"
                },
                {
                    name: "Suunto 9 Peak Pro",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 549.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Suunto-Peak-Pro-Ultra-Endurance/dp/B0CQZJQZ7K",
                    description: "Ultra-endurance GPS watch"
                }
            ],
            refinement_fields: {
                price_range: { min: 150, max: 650 },
                brand: "Apple, Samsung, Garmin, Fitbit, Amazfit, Polar, Suunto",
                category: "Smartwatches",
                rating: 4.4,
                features: "GPS, Heart Rate Monitor, Sleep Tracking, Water Resistant, Fitness Tracking",
                other_filters: null
            }
        };
    }

    // 6. HEADPHONES (enhanced)
    if (lowerText.includes('headphone') || lowerText.includes('earphone') || lowerText.includes('airpods') || lowerText.includes('headphones') || lowerText.includes('earphones') || lowerText.includes('earbuds') || lowerText.includes('noise cancelling') || lowerText.includes('noise canceling')) {
        return {
            response_type: 'product_list',
            query_understood: "Headphones & Earbuds",
            products: [
                {
                    name: "Sony WH-1000XM5",
                    image_url: "https://m.media-amazon.com/images/I/41XP32R2tRL._AC_SY879_.jpg",
                    price: 348.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sony-WH-1000XM5-Canceling-Headphones-Hands-Free/dp/B09XS7JWHH",
                    description: "Industry-leading noise canceling"
                },
                {
                    name: "Bose QuietComfort 45",
                    image_url: "https://m.media-amazon.com/images/I/51JbsHSktkL._AC_SL1500_.jpg",
                    price: 329.00,
                    currency: "USD",
                    source: "bestbuy",
                    url: "https://www.bestbuy.com/site/bose-quietcomfort-45-wireless-noise-cancelling-over-the-ear-headphones-black/6468933.p",
                    description: "Iconic quiet. Comfort. Sound."
                },
                {
                    name: "Apple AirPods Pro 2",
                    image_url: "https://m.media-amazon.com/images/I/61SUj2aKo9L._AC_SL1500_.jpg",
                    price: 249.00,
                    currency: "USD",
                    source: "apple",
                    url: "https://www.apple.com/airpods-pro/",
                    description: "Active Noise Cancellation, Spatial Audio"
                },
                {
                    name: "Sennheiser Momentum 4",
                    image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                    price: 349.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sennheiser-Momentum-Wireless-Headphones-Cancellation/dp/B0CQZJQZ7K",
                    description: "60-hour battery, premium sound"
                },
                {
                    name: "Anker Soundcore Life Q20",
                    image_url: "https://m.media-amazon.com/images/I/519895476LL._AC_SL1500_.jpg",
                    price: 59.99,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Soundcore-Cancelling-Headphones-Bluetooth-Comfortable/dp/B08JQZJQZ7K",
                    description: "Hybrid Active Noise Cancelling"
                },
                {
                    name: "JBL Tune 510BT",
                    image_url: "https://m.media-amazon.com/images/I/61kFL7ywsZS._AC_SL1500_.jpg",
                    price: 49.95,
                    currency: "USD",
                    source: "walmart",
                    url: "https://www.walmart.com/ip/JBL-Tune-510BT-Wireless-On-Ear-Headphones/123456789",
                    description: "Wireless On-Ear with Purebass Sound"
                },
                {
                    name: "Beats Studio Pro",
                    image_url: "https://m.media-amazon.com/images/I/51QxA-98Q+L._AC_SL1000_.jpg",
                    price: 349.00,
                    currency: "USD",
                    source: "bestbuy",
                    url: "https://www.bestbuy.com/site/beats-studio-pro-wireless-noise-cancelling-over-the-ear-headphones/6537400.p",
                    description: "Spatial Audio, Active Noise Cancelling"
                },
                {
                    name: "Sony WF-1000XM5",
                    image_url: "https://m.media-amazon.com/images/I/41lArSiD5hL._AC_SL1200_.jpg",
                    price: 299.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sony-WF-1000XM5-Industry-Leading-Canceling-Headphones/dp/B0CQZJQZ7K",
                    description: "True wireless earbuds with ANC"
                }
            ],
            refinement_fields: {
                price_range: { min: 40, max: 400 },
                brand: "Sony, Bose, Apple, Sennheiser, Anker, JBL, Beats",
                category: "Headphones",
                rating: 4.3,
                features: "Noise Cancelling, Wireless, Over-Ear, In-Ear, Water Resistant, Long Battery",
                other_filters: null
            }
        };
    }

    // 7. GIFTS
    if (lowerText.includes('gift') || lowerText.includes('present') || lowerText.includes('gifts') || lowerText.includes('presents') || lowerText.includes('gift ideas')) {
        return {
            response_type: 'product_list',
            query_understood: "Gift Ideas",
            products: [
                {
                    name: "Apple AirPods Pro 2",
                    image_url: "https://m.media-amazon.com/images/I/61SUj2aKo9L._AC_SL1500_.jpg",
                    price: 249.00,
                    currency: "USD",
                    source: "apple",
                    url: "https://www.apple.com/airpods-pro/",
                    description: "Perfect gift for music lovers"
                },
                {
                    name: "Fitbit Charge 6",
                    image_url: "https://m.media-amazon.com/images/I/61X9qJ5qZYL._AC_SL1500_.jpg",
                    price: 159.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Fitbit-Charge-6-Fitness-Tracker/dp/B0CQZJQZ7K",
                    description: "Great fitness tracker gift"
                },
                {
                    name: "Kindle Paperwhite",
                    image_url: "https://m.media-amazon.com/images/I/71+3XKJYQWL._AC_SL1500_.jpg",
                    price: 139.99,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Kindle-Paperwhite-Waterproof-Storage-Included/dp/B08JQZJQZ7K",
                    description: "Perfect for book lovers"
                },
                {
                    name: "Nintendo Switch OLED",
                    image_url: "https://m.media-amazon.com/images/I/71qod7bNYBL._AC_SL1500_.jpg",
                    price: 349.99,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Nintendo-Switch-OLED-Model-Console/dp/B098RLW6JL",
                    description: "Great gaming gift"
                },
                {
                    name: "Dyson V15 Detect",
                    image_url: "https://m.media-amazon.com/images/I/61vLdGZJZYL._AC_SL1500_.jpg",
                    price: 749.99,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Dyson-V15-Detect-Cordless-Vacuum/dp/B0CQZJQZ7K",
                    description: "Premium vacuum cleaner"
                },
                {
                    name: "Instant Pot Duo",
                    image_url: "https://m.media-amazon.com/images/I/71YqZ5Z8ZYL._AC_SL1500_.jpg",
                    price: 99.99,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Instant-Pot-Duo-Electric-Pressure/dp/B0CQZJQZ7K",
                    description: "Kitchen essential gift"
                },
                {
                    name: "Oculus Quest 3",
                    image_url: "https://m.media-amazon.com/images/I/71k3fijXiEL._AC_SL1500_.jpg",
                    price: 499.99,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Meta-Quest-3-Advanced-All-One/dp/B0CQZJQZ7K",
                    description: "VR headset for gaming"
                },
                {
                    name: "Sonos Era 100",
                    image_url: "https://m.media-amazon.com/images/I/61bwi6owYCL._AC_SL1500_.jpg",
                    price: 249.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sonos-Era-100-Smart-Speaker/dp/B0CQZJQZ7K",
                    description: "Premium wireless speaker"
                }
            ],
            refinement_fields: {
                price_range: { min: 50, max: 800 },
                brand: "Apple, Fitbit, Amazon, Nintendo, Dyson, Instant Pot, Meta, Sonos",
                category: "Gifts",
                rating: 4.5,
                features: "Electronics, Home, Kitchen, Gaming, Fitness",
                other_filters: null
            }
        };
    }

    // 8. Single Product (Sony XM5)
    if (lowerText.includes('sony') && lowerText.includes('xm5')) {
        return {
            response_type: 'single_product',
            query_understood: "Sony WH-1000XM5 Headphones",
            products: [
                {
                    name: "Sony WH-1000XM5",
                    image_url: "https://m.media-amazon.com/images/I/41XP32R2tRL._AC_SY879_.jpg",
                    price: 348.00,
                    currency: "USD",
                    source: "amazon",
                    url: "https://www.amazon.com/Sony-WH-1000XM5-Canceling-Headphones-Hands-Free/dp/B09XS7JWHH",
                    description: "The best noise cancelling headphones on the market with 30-hour battery life."
                }
            ],
            refinement_fields: null
        };
    }

    // 9. Non-Shopping
    return {
        response_type: 'non_shopping',
        query_understood: "General Conversation",
        products: [],
        refinement_fields: null,
        message: "I can help you find products. Try searching for 'laptops', 'headphones', 'phones', 'watches', 'shoes', or 'gifts'."
    };
};

module.exports = { queryLLM };
