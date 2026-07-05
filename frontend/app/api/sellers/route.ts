import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Sellers API ready",
    data: [
      {
        id: "seller-1",
        name: "FrozenHub",
        status: "active",
      },
    ],
  })
}
