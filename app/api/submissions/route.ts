import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '100');
    const offset = parseInt(searchParams.get('offset') || '0');
    
    // Get all submissions with pagination
    const submissions = await prisma.submission.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
      skip: offset,
    });
    
    // Get total count
    const total = await prisma.submission.count();
    
    // Parse answers JSON for each submission
    const formattedSubmissions = submissions.map(sub => ({
      ...sub,
      answers: JSON.parse(sub.answers),
    }));
    
    return NextResponse.json({
      submissions: formattedSubmissions,
      total,
      limit,
      offset,
    });
    
  } catch (error) {
    console.error('Fetch submissions error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}
