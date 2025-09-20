import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const state = searchParams.get('state');
    const chamber = searchParams.get('chamber');
    
    const members = await prisma.member.findMany({
      where: {
        ...(state && { state }),
        ...(chamber && { chamber }),
      },
      include: {
        committees: {
          include: { Committee: true }
        }
      }
    });
    
    return NextResponse.json({ members });
  } catch (error) {
    console.error('Members API error:', error);
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
  }
}
