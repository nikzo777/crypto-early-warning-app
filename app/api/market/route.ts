
import { NextResponse } from "next/server";
import { saveSnapshot } from "@/lib/store";

export async function GET() {
  try {
    const url =
      "https://api.coingecko.com/api/v3/simple/price?ids=akash-network,render-token&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true";

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "CoinGecko API request failed",
          status: response.status,
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    const result = {
      AKT: {
        price: data["akash-network"]?.usd ?? null,
        change24h: data["akash-network"]?.usd_24h_change ?? null,
        volume24h: data["akash-network"]?.usd_24h_vol ?? null,
      },
      RENDER: {
        price: data["render-token"]?.usd ?? null,
        change24h: data["render-token"]?.usd_24h_change ?? null,
        volume24h: data["render-token"]?.usd_24h_vol ?? null,
      },
      updatedAt: new Date().toISOString(),
    };

    // Save market snapshot to local history
    await saveSnapshot({
      timestamp: result.updatedAt,
      AKT: {
        price: result.AKT.price,
        volume24h: result.AKT.volume24h,
      },
      RENDER: {
        price: result.RENDER.price,
        volume24h: result.RENDER.volume24h,
      },
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Market API error:", error);

    return NextResponse.json(
      { error: "Unable to fetch market data" },
      { status: 500 }
    );
  }
}
