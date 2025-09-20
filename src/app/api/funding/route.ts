import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const memberId = searchParams.get('memberId');
    const cycle = searchParams.get('cycle');
    
    const contributions = await prisma.contribution.findMany({
      where: {
        ...(memberId && { memberId }),
        ...(cycle && { cycle: parseInt(cycle) }),
      },
      include: {
        Member: true
      }
    });
    
    return NextResponse.json({ contributions });
  } catch (error) {
    console.error('Funding API error:', error);
    return NextResponse.json({ error: 'Failed to fetch funding data' }, { status: 500 });
  }
}
