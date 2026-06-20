import Product from "../models/Product.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const copyUploadedImages = () => {
  try {
    const src1 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896340182.png";
    const src2 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896351218.png";
    const src3 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896574790.png";
    const src4 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896563370.png";
    const src5 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896715115.png";
    const src6 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896723165.png";
    const src7 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896854623.png";
    const src8 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781896854818.png";
    const src9 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781897234223.png";
    const src10 = "C:\\Users\\santh\\.gemini\\antigravity\\brain\\f918504e-aa5e-4eae-8cc1-94962ab869cd\\media__1781897242320.png";
    
    const destDir = path.join(__dirname, "..", "..", "client", "public", "images");
    
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    
    if (fs.existsSync(src1)) {
      fs.copyFileSync(src1, path.join(destDir, "iphone12_1.png"));
      console.log("📷  Copied iPhone 12 image 1 to client public directory.");
    } else {
      console.warn("⚠️  Source iPhone 12 image 1 not found at path:", src1);
    }
    
    if (fs.existsSync(src2)) {
      fs.copyFileSync(src2, path.join(destDir, "iphone12_2.png"));
      console.log("📷  Copied iPhone 12 image 2 to client public directory.");
    } else {
      console.warn("⚠️  Source iPhone 12 image 2 not found at path:", src2);
    }

    if (fs.existsSync(src3)) {
      fs.copyFileSync(src3, path.join(destDir, "samsung_1.png"));
      console.log("📷  Copied Samsung S23 image 1 to client public directory.");
    } else {
      console.warn("⚠️  Source Samsung S23 image 1 not found at path:", src3);
    }

    if (fs.existsSync(src4)) {
      fs.copyFileSync(src4, path.join(destDir, "samsung_2.png"));
      console.log("📷  Copied Samsung S23 image 2 to client public directory.");
    } else {
      console.warn("⚠️  Source Samsung S23 image 2 not found at path:", src4);
    }

    if (fs.existsSync(src5)) {
      fs.copyFileSync(src5, path.join(destDir, "pixel7_1.png"));
      console.log("📷  Copied Google Pixel 7 image 1 to client public directory.");
    } else {
      console.warn("⚠️  Source Google Pixel 7 image 1 not found at path:", src5);
    }

    if (fs.existsSync(src6)) {
      fs.copyFileSync(src6, path.join(destDir, "pixel7_2.png"));
      console.log("📷  Copied Google Pixel 7 image 2 to client public directory.");
    } else {
      console.warn("⚠️  Source Google Pixel 7 image 2 not found at path:", src6);
    }

    if (fs.existsSync(src7)) {
      fs.copyFileSync(src7, path.join(destDir, "realme_1.png"));
      console.log("📷  Copied Realme buds image 1 to client public directory.");
    } else {
      console.warn("⚠️  Source Realme buds image 1 not found at path:", src7);
    }

    if (fs.existsSync(src8)) {
      fs.copyFileSync(src8, path.join(destDir, "realme_2.png"));
      console.log("📷  Copied Realme buds image 2 to client public directory.");
    } else {
      console.warn("⚠️  Source Realme buds image 2 not found at path:", src8);
    }

    if (fs.existsSync(src9)) {
      fs.copyFileSync(src9, path.join(destDir, "mrf_1.png"));
      console.log("📷  Copied MRF cricket bat image 1 to client public directory.");
    } else {
      console.warn("⚠️  Source MRF cricket bat image 1 not found at path:", src9);
    }

    if (fs.existsSync(src10)) {
      fs.copyFileSync(src10, path.join(destDir, "mrf_2.png"));
      console.log("📷  Copied MRF cricket bat image 2 to client public directory.");
    } else {
      console.warn("⚠️  Source MRF cricket bat image 2 not found at path:", src10);
    }
  } catch (error) {
    console.error("❌  Error copying uploaded images: ", error.message);
  }
};

const seedProducts = [
  // --- MOBILES (4 items) ---
  {
    title: "Iphone 12",
    description: "Apple iPhone featuring a high-resolution Super Retina XDR display, advanced dual-camera system, and ceramic shield front cover for superior drop protection.",
    mainImg: "/images/iphone12_1.png",
    carousel: [
      "/images/iphone12_1.png",
      "/images/iphone12_2.png"
    ],
    sizes: ["64GB", "128GB", "256GB"],
    category: "mobiles",
    gender: "Unisex",
    price: 67999,
    discount: 15,
    reviews: [
      { name: "Rahul Sharma", rating: 5, comment: "Amazing phone! Display is super crisp and battery easily lasts all day." },
      { name: "Sneha Patel", rating: 4, comment: "Great cameras, but charger not included in the box." }
    ]
  },
  {
    title: "Samsung Galaxy S23",
    description: "Samsung flagship smartphone featuring a 50MP triple camera system, Snapdragon 8 Gen 2, and a sleek glass back with eco-conscious materials.",
    mainImg: "/images/samsung_1.png",
    carousel: [
      "/images/samsung_1.png",
      "/images/samsung_2.png"
    ],
    sizes: ["128GB", "256GB"],
    category: "mobiles",
    gender: "Unisex",
    price: 74999,
    discount: 12,
    reviews: [
      { name: "Amit Verma", rating: 5, comment: "The zoom on the camera is unbelievable. Absolute powerhouse." }
    ]
  },
  {
    title: "Google Pixel 7",
    description: "Google smartphone powered by Google Tensor G2. Outstanding photography capabilities with Magic Eraser and photo unblur features.",
    mainImg: "/images/pixel7_1.png",
    carousel: [
      "/images/pixel7_1.png",
      "/images/pixel7_2.png"
    ],
    sizes: ["128GB"],
    category: "mobiles",
    gender: "Unisex",
    price: 49999,
    discount: 18,
    reviews: [
      { name: "Ananya Iyer", rating: 4, comment: "The pure Android experience is so smooth. Camera software is unmatched." }
    ]
  },

  // --- ELECTRONICS (4 items) ---
  {
    title: "Realme buds",
    description: "True wireless earbuds with 10.2mm dynamic bass boost drivers, active noise cancellation, and up to 30 hours of playback.",
    mainImg: "/images/realme_1.png",
    carousel: [
      "/images/realme_1.png",
      "/images/realme_2.png"
    ],
    sizes: ["Standard"],
    category: "Electronics",
    gender: "Unisex",
    price: 2599,
    discount: 35,
    reviews: [
      { name: "Pooja Hegde", rating: 5, comment: "Very punchy bass, noise cancellation is surprisingly good for the price." }
    ]
  },
  {
    title: "Sony WH-1000XM4 Headset",
    description: "Industry-leading wireless noise-cancelling over-ear headphones with touch controls, speak-to-chat, and multipoint Bluetooth pairing.",
    mainImg: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80"
    ],
    sizes: ["Standard"],
    category: "Electronics",
    gender: "Unisex",
    price: 19999,
    discount: 20,
    reviews: [
      { name: "Vikram Seth", rating: 5, comment: "Best headphones on the market. Noise cancellation is magic." }
    ]
  },
  {
    title: "Smart LED Projector",
    description: "Ultra HD portable LED projector with built-in speakers, Android OS, Netflix and YouTube support, and wireless screen mirroring.",
    mainImg: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&q=80",
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&q=80"
    ],
    sizes: ["Standard"],
    category: "Electronics",
    gender: "Unisex",
    price: 14999,
    discount: 25,
    reviews: [
      { name: "Deepak J.", rating: 4, comment: "Bright picture even with lights on. Interface is a bit slow though." }
    ]
  },
  {
    title: "Mechanical Keyboard",
    description: "Tactile mechanical keyboard with hot-swappable red switches, double-shot PBT keycaps, and customizable RGB backlight profiles.",
    mainImg: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80",
      "https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=500&q=80"
    ],
    sizes: ["Standard"],
    category: "Electronics",
    gender: "Unisex",
    price: 4499,
    discount: 15,
    reviews: [
      { name: "Abhishek G.", rating: 5, comment: "Beautiful typing sound and excellent RGB layout. Sturdy build." }
    ]
  },

  // --- SPORTS EQUIPMENTS (4 items) ---
  {
    title: "MRF cricket bat",
    description: "Popular willow wood cricket bat designed for excellent shock absorption and powerful shots, complete with pre-applied bat grip.",
    mainImg: "/images/mrf_1.png",
    carousel: [
      "/images/mrf_1.png",
      "/images/mrf_2.png"
    ],
    sizes: ["Size 5", "Size 6", "Full Size"],
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 1308,
    discount: 23,
    reviews: [
      { name: "Sachin K.", rating: 5, comment: "Well balanced bat. Great stroke play for leather ball." }
    ]
  },
  {
    title: "Classic Wooden Chess Set",
    description: "Premium handcrafted wooden chess board with solid wood chess pieces, featuring built-in storage drawers for pieces and felted bottoms.",
    mainImg: "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?w=500&q=80",
      "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=500&q=80"
    ],
    sizes: ["Medium", "Large"],
    category: "Sports-Equipment",
    gender: "Unisex",
    price: 919,
    discount: 35,
    reviews: [
      { name: "Neeraj D.", rating: 4, comment: "Excellent border bounce. Coins are decent, powder is high quality." }
    ]
  },

  // --- FASHION (4 items) ---
  {
    title: "Men's Leather Biker Jacket",
    description: "Rugged style biker leather jacket crafted from 100% genuine lambskin leather, features zip closures and polyester lining.",
    mainImg: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&q=80",
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "Fashion",
    gender: "Men",
    price: 4999,
    discount: 25,
    reviews: [
      { name: "Rohit V.", rating: 5, comment: "Extremely soft leather, snug fit, looks very stylish." }
    ]
  },
  {
    title: "Women's Designer Handbag",
    description: "Chic leather shoulder handbag featuring dual grab handles, a golden chain accent strap, and organized inner compartments.",
    mainImg: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80"
    ],
    sizes: ["One Size"],
    category: "Fashion",
    gender: "Women",
    price: 3499,
    discount: 15,
    reviews: [
      { name: "Kriti S.", rating: 5, comment: "Spacious and elegant. Perfect accessory for both work and dinner." }
    ]
  },
  {
    title: "Classic Denim Pants",
    description: "Versatile medium wash denim pants crafted from premium durable cotton denim, featuring a classic 5-pocket design and button closure.",
    mainImg: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80"
    ],
    sizes: ["M", "L", "XL"],
    category: "Fashion",
    gender: "Unisex",
    price: 1899,
    discount: 30,
    reviews: [
      { name: "Alok N.", rating: 4, comment: "Good heavy denim. Fit is slightly loose, but very comfortable." }
    ]
  },
  {
    title: "Premium Running Shoes",
    description: "Lightweight, breathable athletic running shoes featuring mesh upper construction and responsive gel-cushioned midsole.",
    mainImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"
    ],
    sizes: ["7", "8", "9", "10"],
    category: "Fashion",
    gender: "Unisex",
    price: 3999,
    discount: 20,
    reviews: [
      { name: "Girish K.", rating: 5, comment: "Feels like walking on clouds. Excellent grip for outdoor running." }
    ]
  },

  // --- GROCERIES (4 items) ---
  {
    title: "Fresh Organic Red Apples",
    description: "Crunchy, sweet, and locally harvested red organic apples, packed fresh in a breathable protective tray container.",
    mainImg: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=500&q=80",
      "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=500&q=80"
    ],
    sizes: ["1kg", "2kg"],
    category: "Groceries",
    gender: "Unisex",
    price: 180,
    discount: 10,
    reviews: [
      { name: "Radha M.", rating: 5, comment: "Very fresh and juicy apples. Excellent packaging." }
    ]
  },
  {
    title: "Premium Basmati Rice",
    description: "Extra-long grain Basmati rice from the foothills of the Himalayas, offering a unique aroma and non-sticky fluffy grains.",
    mainImg: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80",
    carousel: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80",
      "https://images.unsplash.com/photo-1536304997881-a372c179924b?w=500&q=80"
    ],
    sizes: ["5kg"],
    category: "Groceries",
    gender: "Unisex",
    price: 750,
    discount: 15,
    reviews: [
      { name: "Suresh P.", rating: 5, comment: "Cooks beautifully. Long grains and wonderful aroma." }
    ]
  }
];

export const seedDatabase = async () => {
  try {
    // Copy any locally uploaded screenshots/images
    copyUploadedImages();

    // Clear the collection to ensure we get exactly our new 15 products!
    console.log("🌱  Clearing products database to seed clean 15-item inventory...");
    await Product.deleteMany({});
    await Product.insertMany(seedProducts);
    console.log("✅  15 products seeded successfully!");

    // Seed admin user
    const adminEmail = "admin@shopez.com";
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      console.log("🌱  Seeding admin user...");
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("admin123", salt);
      await User.create({
        username: "admin",
        email: adminEmail,
        password: hashedPassword,
        usertype: "admin"
      });
      console.log("✅  Admin user seeded successfully!");
    }
  } catch (error) {
    console.error("❌  Error seeding database: ", error.message);
  }
};
