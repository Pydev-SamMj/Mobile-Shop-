import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    // Seed admin
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await prisma.admin.upsert({
        where: { username: "admin" },
        update: {},
        create: {
            username: "admin",
            password: hashedPassword,
        },
    });

    // Seed products
    const products = [
        {
            name: "Samsung Galaxy A36",
            slug: "samsung-galaxy-a36",
            brand: "Samsung",
            price: 28999,
            description:
                "The Samsung Galaxy A36 features a stunning Super AMOLED display, powerful processor, and a versatile camera system perfect for everyday use.",
            ram: "8GB",
            storage: "128GB",
            stock: 15,
            imageUrl: "/images/products/samsung-a36.jpg",
            images: JSON.stringify([
                "/images/products/samsung-a36.jpg",
                "/images/products/samsung-a36-2.jpg",
            ]),
            colors: JSON.stringify(["Awesome Black", "Awesome Lavender", "Awesome White"]),
            featured: true,
            latest: true,
            emi: true,
            exchange: true,
            specs: JSON.stringify({
                Display: "6.7\" Super AMOLED, 120Hz",
                Processor: "Snapdragon 6 Gen 1",
                Battery: "5000mAh",
                Camera: "50MP + 8MP + 5MP",
                "Front Camera": "12MP",
                OS: "Android 14",
                Network: "5G",
                Charging: "45W Fast Charging",
            }),
        },
        {
            name: "iPhone 15",
            slug: "iphone-15",
            brand: "Apple",
            price: 69999,
            description:
                "iPhone 15 with Dynamic Island, 48MP Main camera, USB-C and A16 Bionic chip. Experience the next level of performance.",
            ram: "6GB",
            storage: "128GB",
            stock: 8,
            imageUrl: "/images/products/iphone-15.jpg",
            images: JSON.stringify(["/images/products/iphone-15.jpg"]),
            colors: JSON.stringify(["Black", "Blue", "Green", "Yellow", "Pink"]),
            featured: true,
            latest: false,
            emi: true,
            exchange: true,
            specs: JSON.stringify({
                Display: "6.1\" Super Retina XDR OLED",
                Processor: "A16 Bionic",
                Battery: "3877mAh",
                Camera: "48MP + 12MP",
                "Front Camera": "12MP TrueDepth",
                OS: "iOS 17",
                Network: "5G",
                Charging: "USB-C Fast Charging",
            }),
        },
        {
            name: "OnePlus 12",
            slug: "oneplus-12",
            brand: "OnePlus",
            price: 64999,
            description:
                "OnePlus 12 with Snapdragon 8 Gen 3, Hasselblad Camera System, and 100W SUPERVOOC charging.",
            ram: "12GB",
            storage: "256GB",
            stock: 6,
            imageUrl: "/images/products/oneplus-12.jpg",
            images: JSON.stringify(["/images/products/oneplus-12.jpg"]),
            colors: JSON.stringify(["Silky Black", "Flowy Emerald"]),
            featured: true,
            latest: true,
            emi: true,
            exchange: true,
            specs: JSON.stringify({
                Display: "6.82\" LTPO AMOLED, 1-120Hz",
                Processor: "Snapdragon 8 Gen 3",
                Battery: "5400mAh",
                Camera: "50MP + 48MP + 64MP Hasselblad",
                "Front Camera": "32MP",
                OS: "OxygenOS 14",
                Network: "5G",
                Charging: "100W SUPERVOOC",
            }),
        },
        {
            name: "Redmi Note 13 Pro",
            slug: "redmi-note-13-pro",
            brand: "Xiaomi",
            price: 24999,
            description:
                "Redmi Note 13 Pro with 200MP OIS camera, 120Hz AMOLED display, and 67W turbo charging.",
            ram: "8GB",
            storage: "256GB",
            stock: 20,
            imageUrl: "/images/products/redmi-note-13-pro.jpg",
            images: JSON.stringify(["/images/products/redmi-note-13-pro.jpg"]),
            colors: JSON.stringify(["Midnight Black", "Arctic White", "Coral Purple"]),
            featured: false,
            latest: true,
            emi: true,
            exchange: true,
            specs: JSON.stringify({
                Display: "6.67\" AMOLED, 120Hz",
                Processor: "Snapdragon 7s Gen 2",
                Battery: "5100mAh",
                Camera: "200MP + 8MP + 2MP",
                "Front Camera": "16MP",
                OS: "Android 13, MIUI 14",
                Network: "4G",
                Charging: "67W Turbo",
            }),
        },
        {
            name: "Vivo V30 Pro",
            slug: "vivo-v30-pro",
            brand: "Vivo",
            price: 39999,
            description:
                "Vivo V30 Pro with AMOLED curved display, Zeiss optics, and 80W FlashCharge.",
            ram: "12GB",
            storage: "256GB",
            stock: 10,
            imageUrl: "/images/products/vivo-v30-pro.jpg",
            images: JSON.stringify(["/images/products/vivo-v30-pro.jpg"]),
            colors: JSON.stringify(["Peacock Green", "Noble Black"]),
            featured: false,
            latest: false,
            emi: true,
            exchange: true,
            specs: JSON.stringify({
                Display: "6.78\" AMOLED Curved, 120Hz",
                Processor: "Dimensity 9200+",
                Battery: "5000mAh",
                Camera: "50MP Zeiss + 50MP + 8MP",
                "Front Camera": "50MP Zeiss",
                OS: "Android 14, FunTouch OS 14",
                Network: "5G",
                Charging: "80W FlashCharge",
            }),
        },
        {
            name: "Realme GT 6",
            slug: "realme-gt-6",
            brand: "Realme",
            price: 34999,
            description:
                "Realme GT 6 powered by Snapdragon 8s Gen 3, 6000-nit ProSight display, and 120W SUPERVOOC.",
            ram: "12GB",
            storage: "256GB",
            stock: 12,
            imageUrl: "/images/products/realme-gt-6.jpg",
            images: JSON.stringify(["/images/products/realme-gt-6.jpg"]),
            colors: JSON.stringify(["Fluid Silver", "Razor Green"]),
            featured: false,
            latest: true,
            emi: true,
            exchange: false,
            specs: JSON.stringify({
                Display: "6.78\" LTPO AMOLED, 1-120Hz",
                Processor: "Snapdragon 8s Gen 3",
                Battery: "5500mAh",
                Camera: "50MP + 8MP + 2MP",
                "Front Camera": "32MP",
                OS: "Android 14, realmeUI 5",
                Network: "5G",
                Charging: "120W SUPERVOOC",
            }),
        },
    ];

    for (const product of products) {
        await prisma.product.upsert({
            where: { slug: product.slug },
            update: {},
            create: product,
        });
    }

    // Seed offers
    const offers = [
        {
            title: "Diwali Dhamaka Offer",
            description: "Get up to ₹5000 off on all premium smartphones. Limited time offer!",
            badge: "Festival Special",
            active: true,
        },
        {
            title: "Exchange Bonus",
            description:
                "Exchange your old phone and get up to ₹3000 extra on top of the trade-in value.",
            badge: "Exchange Offer",
            active: true,
        },
        {
            title: "0% EMI Available",
            description: "Buy any smartphone above ₹15,000 on 0% EMI for up to 12 months.",
            badge: "EMI Offer",
            active: true,
        },
        {
            title: "Student Discount",
            description:
                "Students get an additional ₹1000 off on any smartphone with valid college ID.",
            badge: "Student Offer",
            active: true,
        },
    ];

    for (const offer of offers) {
        await prisma.offer.create({ data: offer });
    }

    // Seed testimonials
    const testimonials = [
        {
            name: "Rahul Sharma",
            location: "Muzaffarpur",
            review:
                "Bought Samsung Galaxy A36 from here. Excellent service and genuine product. Very helpful staff!",
            rating: 5,
            active: true,
        },
        {
            name: "Priya Singh",
            location: "Hajipur",
            review:
                "Best mobile shop in town. Got a great deal on iPhone 15 with EMI. Highly recommend!",
            rating: 5,
            active: true,
        },
        {
            name: "Amit Kumar",
            location: "Muzaffarpur",
            review:
                "Amazing experience! Exchanged my old phone and got good value. Will definitely come back.",
            rating: 4,
            active: true,
        },
        {
            name: "Sunita Devi",
            location: "Sitamarhi",
            review: "Friendly staff, good prices, and quick service. Got my Redmi Note 13 Pro here.",
            rating: 5,
            active: true,
        },
    ];

    for (const testimonial of testimonials) {
        await prisma.testimonial.create({ data: testimonial });
    }

    console.log("✅ Database seeded successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
