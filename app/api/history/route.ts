
import { NextResponse } from "next/server";
import { getHistory } from "@/lib/store";

export async function GET() {
  try {
    const history = await getHistory();

    return NextResponse.json({
      count: history.length,
      history,
    });
  } catch (error) {
    console.error("History API error:", error);

    return NextResponse.json(
      { error: "Unable to fetch market history" },
      { status: 500 }
    );
  }
}
