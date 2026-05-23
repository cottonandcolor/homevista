import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const LISTINGS = [
  {
    title: "Modern Family Home with Pool",
    description: "Stunning 4-bedroom home with an open floor plan, chef's kitchen, and a sparkling pool. Recently renovated with premium finishes throughout.",
    price: 649000,
    address: "2847 Oak Ridge Dr",
    city: "Austin",
    state: "TX",
    zip: "78701",
    beds: 4, baths: 3, sqft: 2800, lotSize: 7500, yearBuilt: 2015,
    type: "HOUSE" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    ],
    amenities: ["Pool", "Garage", "AC", "Garden"],
  },
  {
    title: "Downtown Luxury Condo",
    description: "Sleek 2-bedroom condo in the heart of downtown. Floor-to-ceiling windows with city views, modern kitchen, and rooftop access.",
    price: 425000,
    address: "500 Congress Ave #1204",
    city: "Austin",
    state: "TX",
    zip: "78701",
    beds: 2, baths: 2, sqft: 1250, lotSize: null, yearBuilt: 2019,
    type: "CONDO" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    amenities: ["Gym", "AC", "Security System", "Balcony"],
  },
  {
    title: "Charming Craftsman Bungalow",
    description: "Beautifully preserved 1920s craftsman bungalow with original hardwood floors, updated kitchen, and a lovely wraparound porch.",
    price: 389000,
    address: "1124 Maple St",
    city: "Portland",
    state: "OR",
    zip: "97201",
    beds: 3, baths: 2, sqft: 1650, lotSize: 5200, yearBuilt: 1924,
    type: "HOUSE" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    ],
    amenities: ["Fireplace", "Garden", "Washer/Dryer"],
  },
  {
    title: "Beachfront Townhouse",
    description: "Rare beachfront townhouse with direct ocean access. 3 stories, rooftop deck, updated interiors and stunning sunrise views.",
    price: 1_150_000,
    address: "88 Ocean Blvd",
    city: "Santa Monica",
    state: "CA",
    zip: "90401",
    beds: 3, baths: 2.5, sqft: 2100, lotSize: 3000, yearBuilt: 2008,
    type: "TOWNHOUSE" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    amenities: ["Balcony", "AC", "Garage", "Security System"],
  },
  {
    title: "Spacious Suburban Ranch",
    description: "Well-maintained 5-bedroom ranch on a large corner lot. Open kitchen, finished basement, two-car garage, and a huge backyard.",
    price: 520000,
    address: "455 Pinecrest Ln",
    city: "Denver",
    state: "CO",
    zip: "80203",
    beds: 5, baths: 3, sqft: 3200, lotSize: 10000, yearBuilt: 1998,
    type: "HOUSE" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&q=80",
    ],
    amenities: ["Garage", "AC", "Garden", "Pet Friendly"],
  },
  {
    title: "Urban Studio Apartment",
    description: "Bright studio apartment in trendy Midtown. Exposed brick, high ceilings, updated appliances. Walking distance to restaurants and transit.",
    price: 185000,
    address: "320 W 45th St #8B",
    city: "New York",
    state: "NY",
    zip: "10036",
    beds: 1, baths: 1, sqft: 520, lotSize: null, yearBuilt: 1962,
    type: "APARTMENT" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    ],
    amenities: ["AC", "Security System"],
  },
  {
    title: "Hilltop Retreat on 2 Acres",
    description: "Private hilltop home with panoramic views, 4 bedrooms, vaulted ceilings, and a wraparound deck. Solar panels and EV charging installed.",
    price: 875000,
    address: "9 Ridgeline Rd",
    city: "Malibu",
    state: "CA",
    zip: "90265",
    beds: 4, baths: 3, sqft: 2600, lotSize: 87120, yearBuilt: 2001,
    type: "HOUSE" as const,
    status: "PENDING" as const,
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    ],
    amenities: ["Solar Panels", "EV Charging", "Balcony", "Fireplace"],
  },
  {
    title: "Investment Land Plot – 5 Acres",
    description: "Prime residential land in a fast-growing area. Utilities at the street. Zoned R-1. Perfect for custom home build or subdivision.",
    price: 210000,
    address: "Lot 14 Sunset Ridge Rd",
    city: "Nashville",
    state: "TN",
    zip: "37201",
    beds: 0, baths: 0, sqft: 217800, lotSize: 217800, yearBuilt: null,
    type: "LAND" as const,
    status: "ACTIVE" as const,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    ],
    amenities: [],
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  let agent = await prisma.user.findUnique({ where: { email: "demo@homevista.com" } });
  if (!agent) {
    agent = await prisma.user.create({
      data: {
        clerkId: "demo_agent_001",
        email: "demo@homevista.com",
        name: "Demo Agent",
        role: "AGENT",
      },
    });
    console.log("✅ Created demo agent");
  }

  for (const data of LISTINGS) {
    await prisma.listing.create({
      data: {
        ...data,
        lotSize: data.lotSize ?? null,
        yearBuilt: data.yearBuilt ?? null,
        images: JSON.stringify(data.images),
        amenities: JSON.stringify(data.amenities),
        agentId: agent.id,
      },
    });
  }

  console.log(`✅ Seeded ${LISTINGS.length} listings`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
