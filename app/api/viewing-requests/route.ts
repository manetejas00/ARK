import { getProperty } from "@/lib/api/properties";
import { NextResponse } from "next/server";
import { submitViewingRequest } from "@/lib/api/inquiries";
import { validateViewing } from "@/lib/api/validation";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new Error("Expected an object");
    body = payload as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  const fieldErrors = validateViewing(body as never);
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ ok: false, error: "validation", fieldErrors }, { status: 422 });
  }
  try {
    const listing = typeof body.propertyId === "string" ? await getProperty(body.propertyId) : null;
    if (listing?.availability === "sold") {
      return NextResponse.json({ ok: false, error: "property_sold" }, { status: 409 });
    }
    return NextResponse.json(await submitViewingRequest(body as never), { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
