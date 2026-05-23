import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { serializeImages, serializeAmenities } from "@/lib/db-helpers";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { rows, agentEmail } = body;

    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({ error: "No rows provided" }, { status: 400 });
    }

    let agent = await prisma.user.findUnique({
      where: { email: agentEmail || "demo@homevista.com" },
    });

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

    const created = await prisma.$transaction(
      rows.map((row: Record<string, string>) =>
        prisma.listing.create({
          data: {
            title: row.title,
            description: row.description || "",
            price: Number(row.price),
            address: row.address,
            city: row.city,
            state: row.state || "",
            zip: row.zip || "",
            beds: Number(row.beds),
            baths: Number(row.baths),
            sqft: Number(row.sqft),
            lotSize: row.lot_size ? Number(row.lot_size) : null,
            yearBuilt: row.year_built ? Number(row.year_built) : null,
            type: (row.type as "HOUSE" | "CONDO" | "TOWNHOUSE" | "LAND" | "APARTMENT") || "HOUSE",
            status: (row.status as "ACTIVE" | "PENDING" | "SOLD" | "DRAFT") || "ACTIVE",
            images: serializeImages([row.image_url_1, row.image_url_2, row.image_url_3].filter(Boolean) as string[]),
            amenities: serializeAmenities(row.amenities ? row.amenities.split(",").map((a: string) => a.trim()) : []),
            agentId: agent!.id,
          },
        })
      )
    );

    return NextResponse.json({ count: created.length }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Bulk import failed" }, { status: 500 });
  }
}
