import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { amount, currency, method } = await request.json()

    // Validate required fields
    if (!amount || !currency || !method) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Simulate processing delay (crypto transactions can be slower)
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Simulate occasional failures (12% chance - crypto can be more volatile)
    if (Math.random() < 0.12) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Crypto payment failed. Network congestion or insufficient funds.',
          gateway: 'crypto'
        },
        { status: 400 }
      )
    }

    // Generate mock order ID
    const orderId = `PF-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    return NextResponse.json({
      success: true,
      orderId,
      gateway: 'Crypto',
      amount,
      currency,
      method,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Crypto mock API error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        gateway: 'crypto'
      },
      { status: 500 }
    )
  }
}
