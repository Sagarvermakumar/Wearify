export type Product = {
    id: string;
    name: string;
    slug: string;
    category: string;
    price: number;
    originalPrice?: number;
    images: string[];
    description: string;
    features: string[];
    material: string;
    sizes: string[];
    isNew?: boolean;
    isBestSeller?: boolean;
    rating?: number;
    reviews?: number;
};

export const products: Product[] = [
    {
        id: "1",
        name: "Classic White Linen Shirt",
        slug: "classic-white-linen-shirt",
        category: "men",
        price: 1499,
        originalPrice: 2499,
        images: [
            "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800&q=80",
            "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80",
        ],
        description:
            "A premium quality linen shirt perfect for summer. Breathable fabric and classic fit make it a wardrobe essential.",
        features: ["100% Linen", "Regular Fit", "Machine Washable", "Breathable"],
        material: "Linen",
        sizes: ["S", "M", "L", "XL"],
        isBestSeller: true,
        rating: 4.5,
        reviews: 120,
    },
    {
        id: "2",
        name: "Floral Summer Dress",
        slug: "floral-summer-dress",
        isBestSeller: true,
        category: "women",
        price: 2999,
        images: [
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
        ],
        description:
            "Elegant floral dress for casual outings and parties. Made with soft cotton blend for maximum comfort.",
        features: ["Floral Print", "Midi Length", "Cotton Blend", "Sleeveless"],
        material: "Cotton Blend",
        sizes: ["XS", "S", "M", "L"],
        isNew: true,
        rating: 4.8,
        reviews: 85,
    },
    {
        id: "3",
        name: "Kids Denim Jacket",
        slug: "kids-denim-jacket",
        category: "kids",
        price: 1299,
        originalPrice: 1999,
        images: [
            "https://plus.unsplash.com/premium_photo-1682097397868-8702f82ce65e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        ],
        description:
            "Stylish denim jacket for kids. Durable and trendy, perfect for layering in cooler weather.",
        features: ["Denim", "Button Closure", "Two Pockets", "Unisex"],
        material: "Denim",
        sizes: ["2-3Y", "4-5Y", "6-7Y"],
        isBestSeller: true,
        rating: 4.6,
        reviews: 45,
    },
    {
        id: "4",
        name: "Silk Saree with Zari Work",
        slug: "silk-saree-zari-work",
        category: "ethnic",
        price: 5999,
        originalPrice: 8999,
        images: [
            "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
        ],
        description:
            "Exquisite silk saree with intricate zari work. Perfect for weddings and festivals.",
        features: ["Pure Silk", "Zari Border", "Blouse Piece Included"],
        material: "Silk",
        sizes: ["Free Size"],
        rating: 4.9,
        reviews: 200,
    },
    {
        id: "5",
        name: "Men's Wool Overcoat",
        slug: "mens-wool-overcoat",
        category: "winter",
        price: 4999,
        images: [
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80",
        ],
        description:
            "Classic wool overcoat to keep you warm and stylish during winter. Features a tailored fit.",
        features: ["Wool Blend", "Notch Lapel", "Lined Interior"],
        material: "Wool Blend",
        sizes: ["M", "L", "XL", "XXL"],
        isNew: true,
        rating: 4.7,
        reviews: 60,
    },
    {
        id: "6",
        name: "Casual Slim Fit Chinos",
        slug: "casual-slim-fit-chinos",
        category: "men",
        price: 1899,
        images: [
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
        ],
        description: "Versatile chinos that go with everything. Comfortable stretch fabric.",
        features: ["Slim Fit", "Stretch Cotton", "4 Pockets"],
        material: "Cotton Elastane",
        sizes: ["30", "32", "34", "36"],
        rating: 4.4,
        reviews: 90,
    },
    {
        id: "7",
        name: "Women's High Heels",
        slug: "womens-high-heels",
        category: "women",
        price: 2499,
        images: [
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
        ],
        description: "Classic pumps for a sophisticated look.",
        features: ["3 inch heel", "Pointed Toe", "Cushioned Insole"],
        material: "Synthetic Leather",
        sizes: ["UK 4", "UK 5", "UK 6", "UK 7"],
        isBestSeller: true,
        rating: 4.3,
        reviews: 150,
    },
    {
        id: "8",
        name: "Boys Graphic T-Shirt",
        slug: "boys-graphic-t-shirt",
        category: "kids",
        price: 599,
        images: [
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&q=80",
        ],
        description: "Fun graphic tee for everyday wear.",
        features: ["100% Cotton", "Round Neck", "Short Sleeves"],
        material: "Cotton",
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
        rating: 4.5,
        reviews: 30,
    },
    {
        id: "100",
        name: "Floral Summer Dress",
        slug: "floral-summer-dress",
        category: "women",
        price: 2899,
        images: [
            "https://images.unsplash.com/photo-1763294632366-2c21cf8a8764?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1762510658623-0a8e9bd151ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEZsb3JhbCUyMFN1bW1lciUyMERyZXNzfGVufDB8fDB8fHww"
        ],
        description:
            "Elegant floral dress perfect for summer outings. Lightweight and breathable.",
        features: ["Floral Print", "Midi Length", "Soft Fabric", "Breathable"],
        material: "Cotton Blend",
        sizes: ["XS", "S", "M", "L"],
        isNew: true,
        rating: 4.8,
        reviews: 120
    },
    {
        id: "101",
        name: "Elegant Party Gown",
        slug: "elegant-party-gown",
        category: "women",
        price: 5499,
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
            "https://images.unsplash.com/photo-1595433707802-6f08a14f3f15?w=800&q=80"
        ],
        description:
            "Designer party gown with premium satin fabric and detailed lacework.",
        features: ["Satin Fabric", "Lace Design", "Full Length", "Soft Inner Lining"],
        material: "Premium Satin",
        sizes: ["S", "M", "L"],
        isNew: false,
        rating: 4.6,
        reviews: 98
    },
    {
        id: "102",
        name: "Casual Denim Jacket",
        slug: "casual-denim-jacket",
        category: "women",
        price: 1999,
        images: [
            "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80",
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=80"
        ],
        description: "Classic denim jacket that pairs well with any casual outfit.",
        features: ["Denim Fabric", "Front Buttons", "Two Pockets", "Slim Fit"],
        material: "Denim",
        sizes: ["S", "M", "L", "XL"],
        isNew: false,
        rating: 4.4,
        reviews: 67
    },
    {
        id: "103",
        name: "Soft Winter Cardigan",
        slug: "soft-winter-cardigan",
        category: "women",
        price: 2499,
        images: [
            "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80",
            "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80"
        ],
        description: "Warm cardigan for winters with ultra-soft woolen fabric.",
        features: ["Woolen", "Cozy Fit", "Long Sleeves", "Ultra Soft"],
        material: "Acrylic Wool",
        sizes: ["M", "L", "XL"],
        isNew: true,
        rating: 4.7,
        reviews: 88
    },
    {
        id: "104",
        name: "Printed Ethnic Kurti",
        slug: "printed-ethnic-kurti",
        category: "women",
        price: 1599,
        images: [
            "https://images.unsplash.com/photo-1720718517204-a66cc17a1052?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1686549446411-a288e97908e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1733311156460-bb9cce46b106?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1733311156460-bb9cce46b106?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D"
        ],
        description: "Beautiful printed kurti perfect for festive and casual wear.",
        features: ["Soft Rayon", "Printed Design", "3/4 Sleeves", "Comfort Fit"],
        material: "Rayon",
        sizes: ["S", "M", "L", "XL"],
        isNew: false,
        rating: 4.5,
        reviews: 105
    },
    {
        id: "105",
        name: "Classic Black Saree",
        slug: "classic-black-saree",
        category: "women",
        price: 3299,
        images: [
            "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=800&q=80",
            "https://images.unsplash.com/photo-1620794341370-162d1f0056b5?w=800&q=80"
        ],
        description: "Designer saree with modern minimalistic embroidery.",
        features: ["Soft Silk", "Elegant Border", "Lightweight", "6 Yards"],
        material: "Soft Silk",
        sizes: ["Free Size"],
        isNew: true,
        rating: 4.9,
        reviews: 140
    },
    {
        id: "106",
        name: "Women’s Office Blazer",
        slug: "womens-office-blazer",
        category: "women",
        price: 2799,
        images: [
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=80",
            "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80"
        ],
        description: "Premium office wear blazer with sharp formal look.",
        features: ["Slim Fit", "Premium Fabric", "Full Sleeves", "Two Pockets"],
        material: "Poly Blend",
        sizes: ["S", "M", "L"],
        isNew: false,
        rating: 4.2,
        reviews: 44
    },
    {
        id: "107",
        name: "Women’s Sportswear Set",
        slug: "womens-sportswear-set",
        category: "women",
        price: 1899,
        images: [
            "https://images.unsplash.com/photo-1704865768087-e27365fa6d81?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1704865768087-e27365fa6d81?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fFByaW50ZWQlMjBFdGhuaWMlMjBLdXJ0aXxlbnwwfHwwfHx8MA%3D%3D"
        ],
        description: "Stretchable sportswear set for workouts and yoga sessions.",
        features: ["Breathable", "Stretchable", "Quick Dry", "Soft Waistband"],
        material: "Poly Elastane",
        sizes: ["XS", "S", "M", "L"],
        isNew: true,
        rating: 4.6,
        reviews: 69
    },
    {
        id: "108",
        name: "Women’s Silk Skirt",
        slug: "womens-silk-skirt",
        category: "women",
        price: 2399,
        images: [
            "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80",
            "https://images.unsplash.com/photo-1595433707802-6f08a14f3f15?w=800&q=80"
        ],
        description: "Soft silk skirt with premium flowy fabric for festive wearing.",
        features: ["Soft Silk", "Flared Design", "Premium Finish"],
        material: "Silk Blend",
        sizes: ["S", "M", "L"],
        isNew: false,
        rating: 4.3,
        reviews: 51
    },
    {
        id: "109",
        name: "Women’s Casual Tee",
        slug: "womens-casual-tee",
        category: "women",
        price: 899,
        images: [
            "https://images.unsplash.com/photo-1688404537732-16e1ecaf7166?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8V29tZW4lRTIlODAlOTlzJTIwQ2FzdWFsJTIwVGVlfGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1630945386735-372fbe731e3f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8V29tZW4lRTIlODAlOTlzJTIwQ2FzdWFsJTIwVGVlfGVufDB8fDB8fHww",
            "https://media.istockphoto.com/id/2231698442/photo/smiling-woman-wearing-pink-t-shirt-with-breast-cancer-awareness-ribbon-looking-away-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=pgnNaFZZXfpnzKvfHwJm612gOIvow9IPaj4YNcfcARI="
        ],
        description: "Lightweight cotton t-shirt perfect for daily wear.",
        features: ["Soft Cotton", "Flexible", "Round Neck"],
        material: "100% Cotton",
        sizes: ["XS", "S", "M", "L", "XL"],
        isNew: true,
        rating: 4.5,
        reviews: 112
    },
    {
        id: "11",
        name: "Men’s Classic Denim Jacket",
        slug: "mens-classic-denim-jacket",
        category: "men",
        price: 2599,
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80"
        ],
        description:
            "A rugged classic denim jacket perfect for casual outings.",
        features: ["Denim Fabric", "Full Sleeves", "Button Closure", "Two Chest Pockets"],
        material: "Denim",
        sizes: ["S", "M", "L", "XL"],
        isNew: true,
        rating: 4.6,
        reviews: 84
    },
    {
        id: "12",
        name: "Men’s Cotton Casual Shirt",
        slug: "mens-cotton-casual-shirt",
        category: "men",
        price: 1499,
        images: [
            "https://images.unsplash.com/photo-1627138511484-516f99a79f66?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1520975918311-42d1e0f0b2a7?w=800&q=80",
            "https://images.unsplash.com/photo-1689836742790-00014d2ade6a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fE1lbiVFMiU4MCU5OXMlMjBDb3R0b24lMjBDYXN1YWwlMjBTaGlydHxlbnwwfHwwfHx8MA%3D%3D",
        ],
        description: "Soft cotton shirt suitable for both office & casual outings.",
        features: ["Soft Cotton", "Slim Fit", "Full Sleeves"],
        material: "100% Cotton",
        sizes: ["M", "L", "XL"],
        isNew: false,
        rating: 4.4,
        reviews: 56
    },
    {
        id: "13",
        name: "Men’s Formal Blazer",
        slug: "mens-formal-blazer",
        category: "men",
        price: 3999,
        images: [
            "https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?w=800&q=80",
            "https://images.unsplash.com/photo-1503341338981-c2a6c1f4a09a?w=800&q=80"
        ],
        description:
            "Premium formal blazer ideal for office, meetings, and events.",
        features: ["Premium Fabric", "Two Pockets", "Slim Fit"],
        material: "Poly Viscose",
        sizes: ["M", "L", "XL"],
        isNew: true,
        rating: 4.7,
        reviews: 102
    },
    {
        id: "14",
        name: "Men’s Black Hoodie",
        slug: "mens-black-hoodie",
        category: "men",
        price: 1699,
        images: [
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
            "https://images.unsplash.com/photo-1520974748391-6a2a6c2b76e9?w=800&q=80"
        ],
        description: "Soft fleece hoodie perfect for winters and casual wear.",
        features: ["Fleece", "Hooded", "Kangaroo Pocket", "Warm Fabric"],
        material: "Fleece",
        sizes: ["M", "L", "XL", "XXL"],
        isNew: false,
        rating: 4.5,
        reviews: 73
    },
    {
        id: "15",
        name: "Men’s Running Sportswear Set",
        slug: "mens-running-sportswear-set",
        category: "men",
        price: 1999,
        images: [

            "https://images.unsplash.com/photo-1752778597829-9e92e6d8b42f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TWVuJUUyJTgwJTk5cyUyMFJ1bm5pbmclMjBTcG9ydHN3ZWFyJTIwU2V0fGVufDB8fDB8fHww",
            "https://media.istockphoto.com/id/1414945262/photo/mockup-of-white-black-heather-oversized-suit-t-shirt-shorts-on-a-posing-guy-in-sneakers-front.webp?a=1&b=1&s=612x612&w=0&k=20&c=yERi8z2z80EjmlXcxXDQ-jxUVmm1zzGB2ji27Ig6FPY=",
        ],
        description:
            "Stretchable sportswear set designed for gym and running.",
        features: ["Quick Dry", "Elastic Fabric", "Comfort Fit"],
        material: "Poly Elastane",
        sizes: ["S", "M", "L", "XL"],
        isNew: true,
        rating: 4.6,
        reviews: 64
    },
    {
        id: "16",
        name: "Men’s Printed T-Shirt",
        slug: "mens-printed-tshirt",
        category: "men",
        price: 899,
        images: [
            "https://images.unsplash.com/photo-1613480838954-10d9f4de0128?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TWVuJUUyJTgwJTk5cyUyMFByaW50ZWQlMjBULVNoaXJ0fGVufDB8fDB8fHww",
            "https://images.unsplash.com/photo-1613480838954-10d9f4de0128?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TWVuJUUyJTgwJTk5cyUyMFByaW50ZWQlMjBULVNoaXJ0fGVufDB8fDB8fHww"
        ],
        description:
            "Comfortable printed t-shirt for everyday casual style.",
        features: ["Soft Cotton", "Breathable", "Round Neck"],
        material: "100% Cotton",
        sizes: ["S", "M", "L", "XL"],
        isNew: true,
        rating: 4.3,
        reviews: 91
    },
    {
        id: "17",
        name: "Men’s Slim Fit Jeans",
        slug: "mens-slim-fit-jeans",
        category: "men",
        price: 1799,
        images: [
            "https://plus.unsplash.com/premium_photo-1690820317586-d9064b624be0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8TWVuJUUyJTgwJTk5cyUyMFNsaW0lMjBGaXQlMjBKZWFuc3xlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1520962910030-f9a86d7a22a5?w=800&q=80"
        ],
        description: "Stylish slim-fit jeans suitable for daily wear.",
        features: ["Stretchable", "Soft Fabric", "Slim Fit"],
        material: "Denim Lycra",
        sizes: ["30", "32", "34", "36"],
        isNew: false,
        rating: 4.2,
        reviews: 47
    },
    {
        id: "18",
        name: "Men’s Checked Shirt",
        slug: "mens-checked-shirt",
        category: "men",
        price: 1599,
        images: [
            "https://images.unsplash.com/photo-1572627286668-91c19b41b891?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fE1lbiVFMiU4MCU5OXMlMjBDaGVja2VkJTIwU2hpcnR8ZW58MHx8MHx8fDA%3D",
            "https://images.unsplash.com/photo-1530845644368-65b47c06f2ef?w=800&q=80"
        ],
        description:
            "Soft checked shirt designed for office and weekend outings.",
        features: ["Cotton Blend", "Full Sleeves", "Soft Collar"],
        material: "Cotton Blend",
        sizes: ["M", "L", "XL"],
        isNew: false,
        rating: 4.4,
        reviews: 58
    },

    {
        id: "20",
        name: "Men’s Premium Polo T-Shirt",
        slug: "mens-premium-polo",
        category: "men",
        price: 1299,
        images: [
            "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80",
            "https://images.unsplash.com/photo-1585386959984-a4155228f236?w=800&q=80"
        ],
        description: "Premium polo t-shirt made with breathable rich cotton.",
        features: ["Rich Cotton", "Collar Neck", "Skin Friendly"],
        material: "Cotton",
        sizes: ["S", "M", "L", "XL"],
        isNew: true,
        rating: 4.6,
        reviews: 124
    },

    {
        id: "22",
        name: "Kids Denim Dungaree",
        slug: "kids-denim-dungaree",
        category: "kids",
        price: 1299,
        images: [
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=80"
        ],
        description:
            "Cute denim dungaree for kids with soft, flexible denim material.",
        features: ["Denim", "Adjustable Straps", "Front Pocket"],
        material: "Denim Cotton",
        sizes: ["2-3Y", "3-4Y", "4-5Y"],
        isNew: false,
        rating: 4.5,
        reviews: 63
    },

    {
        id: "24",
        name: "Kids Printed Frock",
        slug: "kids-printed-frock",
        category: "kids",
        price: 999,
        images: [
            "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80",
            "https://images.unsplash.com/photo-1595433707802-6f08a14f3f15?w=800&q=80"
        ],
        description: "Cute printed frock made with soft cotton fabric.",
        features: ["Printed Design", "Soft Fabric", "Flexible"],
        material: "Cotton Blend",
        sizes: ["2-3Y", "3-4Y", "4-5Y"],
        isNew: false,
        rating: 4.4,
        reviews: 58
    },
    {
        id: "25",
        name: "Kids Raincoat Set",
        slug: "kids-raincoat-set",
        category: "kids",
        price: 799,
        images: [
            "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
            "https://images.unsplash.com/photo-1520974748391-6a2a6c2b76e9?w=800&q=80"
        ],
        description:
            "Lightweight raincoat set with waterproof protection for kids.",
        features: ["Waterproof", "Hooded", "Easy to Dry"],
        material: "PVC Blend",
        sizes: ["3-4Y", "4-5Y", "5-6Y"],
        isNew: true,
        rating: 4.3,
        reviews: 41
    },
    {
        id: "26",
        name: "Kids Night Suit",
        slug: "kids-night-suit",
        category: "kids",
        price: 699,
        images: [
            "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80",
            "https://images.unsplash.com/photo-1520975918311-42d1e0f0b2a7?w=800&q=80"
        ],
        description: "Soft cotton night suit set for peaceful sleep.",
        features: ["Soft Cotton", "Stretchable", "Comfort Fit"],
        material: "100% Cotton",
        sizes: ["2-3Y", "3-4Y", "4-5Y"],
        isNew: false,
        rating: 4.8,
        reviews: 102
    },
    {
        id: "27",
        name: "Kids Party Dress",
        slug: "kids-party-dress",
        category: "kids",
        price: 1499,
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
            "https://images.unsplash.com/photo-1595433707802-6f08a14f3f15?w=800&q=80"
        ],
        description: "Fancy party dress for special occasions.",
        features: ["Designer Look", "Soft Inner Lining", "Premium Quality"],
        material: "Net & Silk Mix",
        sizes: ["3-4Y", "4-5Y", "5-6Y"],
        isNew: true,
        rating: 4.7,
        reviews: 112
    },


    {
        id: "30",
        name: "Kids Jogger Pants",
        slug: "kids-jogger-pants",
        category: "kids",
        price: 699,
        images: [
            "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80",
            "https://images.unsplash.com/photo-1585386959984-a4155228f236?w=800&q=80"
        ],
        description:
            "Stretchable joggers perfect for playing, running, and casual wear.",
        features: ["Stretchable", "Soft Waistband", "Comfort Fit"],
        material: "Cotton Lycra",
        sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
        isNew: false,
        rating: 4.4,
        reviews: 57
    }
];

export const categories = [
    {
        id: "men",
        name: "Men",
        image: "https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        slug: "men",
    },
    {
        id: "women",
        name: "Women",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
        slug: "women",
    },
    {
        id: "kids",
        name: "Kids",
        image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=800&q=80",
        slug: "kids",
    },
    {
        id: "ethnic",
        name: "Ethnic",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
        slug: "ethnic",
    },
    {
        id: "winter",
        name: "Winter",
        image: "https://images.unsplash.com/photo-1632965551046-052f2d3394ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d2ludGVyJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        slug: "winter",
    },
];
