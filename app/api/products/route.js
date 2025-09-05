import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'app', 'data', 'products.json')
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const products = JSON.parse(fileContents)
    
    return NextResponse.json(products)
  } catch (error) {
    console.error('Error reading products:', error)
    return NextResponse.json(
      { error: 'Failed to load products' },
      { status: 500 }
    )
  }
}

// For future cart functionality
export async function POST(request) {
  try {
    const body = await request.json()
    // Here you would handle adding items to cart
    // For now, just return success
    return NextResponse.json({ success: true, message: 'Product added to cart' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    )
  }
}