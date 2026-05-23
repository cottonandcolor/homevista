import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseListing, serializeImages, serializeAmenities } from "@/lib/db-helpers";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const listing = await prisma.listing.findUnique({
      where: { id },
      include: { agent: { select: { id: true, name: true, email: true } } },
    });
    if (!listing) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(parseListing(listing as unknown as Record<string, unknown>));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch listing" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await req.json();
    const listing = await prisma.listing.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        price: Number(body.price),
        address: body.address,
        city: body.city,
        state: body.state,
        zip: body.zip,
        beds: Number(body.beds),
        baths: Number(body.baths),
        sqft: Number(body.sqft),
        lotSize: body.lotSize ? Number(body.lotSize) : null,
        yearBuilt: body.yearBuilt ? Number(body.yearBuilt) : null,
        type: body.type,
        status: body.status,
        images: serializeImages(body.images || []),
        amenities: serializeAmenities(body.amenities || []),
      },
      include: { agent: { select: { id: true, name: true, email: true } } },
    });
    return NextResponse.json(parseListing(listing as unknown as Record<string, unknown>));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update listing" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await prisma.listing.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete listing" }, { status: 500 });
  }
}
