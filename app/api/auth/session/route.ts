import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/tickets/constants";

export async function GET() {
  const jar = await cookies();
  const authenticated = jar.get(SESSION_COOKIE)?.value === "1";
  return NextResponse.json({ authenticated });
}
