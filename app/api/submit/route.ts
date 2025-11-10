import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { name, email, answers, scores, interpretation } = body;
    
    // Validate required fields
    if (!name || !answers || !scores) {
      return NextResponse.json(
        { error: 'Missing required fields: name, answers, and scores are required' },
        { status: 400 }
      );
    }
    
    // Create submission in database
    const submission = await prisma.submission.create({
      data: {
        name,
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
