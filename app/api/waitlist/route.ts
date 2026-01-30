import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, courseId } = body

    // Validate required fields
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Log the waitlist signup (in production, store in database)
    console.log('Waitlist Signup:', {
      email,
      courseId: courseId || 'general',
      timestamp: new Date().toISOString(),
    })

    // In Phase 2, store in Supabase database
    // For now, return success
    
    return NextResponse.json(
      {
        success: true,
        message: 'Successfully joined the waitlist! You\'ll be notified when courses launch.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Waitlist signup error:', error)
    return NextResponse.json(
      { error: 'Failed to join waitlist. Please try again.' },
      { status: 500 }
    )
  }
}
