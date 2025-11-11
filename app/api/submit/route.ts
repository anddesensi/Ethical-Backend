import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { firstName, lastName, name, email, answers, scores, interpretation } = body;
    
    // Support both firstName/lastName and name for backwards compatibility
    const fullName = firstName && lastName 
      ? `${firstName} ${lastName}` 
      : name || '';
    
    // Validate required fields
    if (!fullName || !answers || !scores) {
      return NextResponse.json(
        { error: 'Missing required fields: firstName, lastName (or name), answers, and scores are required' },
        { status: 400 }
      );
    }
    
    // Create submission in database
    const submission = await prisma.submission.create({
      data: {
        name: fullName,
        email: email || null,
        scoreX: scores.x,
        scoreY: scores.y,
        framework: interpretation?.framework || 'Unknown',
        harmOrientation: interpretation?.harmOrientation || 'Unknown',
        answers: JSON.stringify(answers),
      },
    });
    
    return NextResponse.json({
      success: true,
      submissionId: submission.id,
      message: 'Assessment submitted successfully!',
    });
    
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit assessment' },
      { status: 500 }
    );
  }
}
