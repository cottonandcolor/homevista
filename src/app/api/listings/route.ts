import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseListing, serializeImages, serializeAmenities } from "@/lib/db-helpers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const type = searchParams.get("type") || "";
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const beds = searchParams.get("beds");
  const status = searchParams.get("status") || "";
  const limit = Number(searchParams.get("limit") || 50);

  try {
    const listings = await prisma.listing.findMany({
      where: {
        AND: [
          status && status !== "ALL" ? { status } : {},
          type ? { type } : {},
          minPrice ? { price: { gte: Number(minPrice) } } : {},
          maxPrice ? { price: { lte: Number(maxPrice) } } : {},
          beds ? { beds: { gte: Number(beds) } } : {},
          q
            ? {
                OR: [
                  { title: { contains: q } },
                  { city: { contains: q } },
                  { address: { contains: q } },
                  { zip: { contains: q } },
                  { state: { contains: q } },
                ],
              }
            : {},
        ],
      },
      include: {
        agent: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return NextResponse.json(listings.map(parseListing));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch listings" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title, description, price, address, city, state, zip,
      lat, lng, beds, baths, sqft, lotSize, yearBuilt,
      type, status, images, amenities, agentEmail,
    } = body;

    let agent = await prisma.user.findUnique({ where: { email: agentEmail || "demo@homevista.com" } });

    if (!agent) {
      agent = await prisma.user.create({
        data: {
          clerkId: `demo_${Date.now()}`,
          email: agentEmail || "demo@homevista.com",
          name: "Demo Agent",
          role: "AGENT",
        },
      });
    }

    const listing = await prisma.listing.create({
      data: {
        title,
        description: description || "",
        price: Number(price),
        address,
        city,
        state,
        zip,
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null,
        beds: Number(beds),
        baths: Number(baths),
        sqft: Number(sqft),
        lotSize: lotSize ? Number(lotSize) : null,
        yearBuilt: yearBuilt ? Number(yearBuilt) : null,
        type: type || "HOUSE",
        status: status || "ACTIVE",
        images: serializeImages(images || []),
        amenities: serializeAmenities(amenities || []),
        agentId: agent.id,
      },
      include: { agent: { select: { id: true, name: true, email: true } } },
    });

    return NextResponse.json(parseListing(listing as unknown as Record<string, unknown>), { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create listing" }, { status: 500 });
  }
}
