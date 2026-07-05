import { NextResponse } from "next/server"

import { mockProducts } from "@/lib/mock-data"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const productId = searchParams.get("id")

  if (productId) {
    const product = mockProducts.find((item) => item.id === productId)

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found",
          data: null,
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: "Product fetched",
      data: product,
    })
  }

  return NextResponse.json({
    success: true,
    message: "Products fetched",
    data: mockProducts,
    total: mockProducts.length,
  })
}
