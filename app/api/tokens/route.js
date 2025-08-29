import { NextRequest, NextResponse } from "next/server";

export async function GET(NextRequest, NextResponse) {
  try {
  } catch (error) {
    NextResponse.json({ error: "Failed to fetch tokens" }, { status: 500 });
  }
}
