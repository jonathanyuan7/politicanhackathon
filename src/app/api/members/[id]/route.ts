import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateMemberProfile, hasSpecialProfile, getSpecialProfile } from '@/lib/member-profiles';

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: memberId } = await params;
    
    // First try to get basic member data from database
    const member = await prisma.member.findUnique({
      where: { id: memberId },
      include: {
        committees: {
          include: {
            Committee: true,
          },
        },
      },
    });

    if (!member) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }

    // Return the member data as-is from the database
    // The database already contains the accurate information we seeded
    const detailedProfile = {
      ...member,
      // Ensure JSON fields are properly formatted
      keyPositions: member.keyPositions ? JSON.parse(member.keyPositions) : [],
      recentBills: member.recentBills ? JSON.parse(member.recentBills) : [],
      votingRecord: member.votingRecord ? JSON.parse(member.votingRecord) : [],
      contactInfo: member.contactInfo ? JSON.parse(member.contactInfo) : {}
    };

    return NextResponse.json({ member: detailedProfile });
  } catch (error) {
    console.error("Error fetching member:", error);
    return NextResponse.json({ error: 'Failed to fetch member' }, { status: 500 });
  }
}