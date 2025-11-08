import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { calculateOpeningDates, getNextOpeningDate } from '@/lib/opening-rules';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';
    const sido = searchParams.get('sido') || '';
    const openToday = searchParams.get('openToday') === 'true';

    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { address: { contains: search } },
      ];
    }

    if (sido) {
      where.sido = sido;
    }

    const markets = await prisma.market.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });

    const total = await prisma.market.count({ where });

    const marketsWithOpeningInfo = markets.map((market: any) => {
      const rule = market.openingRuleData as any;
      const nextOpening = getNextOpeningDate(rule, new Date());

      return {
        id: market.id,
        name: market.name,
        address: market.address,
        sido: market.sido,
        sigungu: market.sigungu,
        latitude: market.latitude,
        longitude: market.longitude,
        phone: market.phone,
        hasParking: market.hasParking,
        hasRestroom: market.hasRestroom,
        acceptsOnuriCard: market.acceptsOnuriCard,
        openingRuleType: market.openingRuleType,
        needsVerification: market.needsVerification,
        nextOpening: nextOpening ? {
          date: nextOpening.date,
          needsVerification: nextOpening.needsVerification,
        } : null,
      };
    });

    let filteredMarkets = marketsWithOpeningInfo;
    if (openToday) {
      const today = new Date();
      filteredMarkets = marketsWithOpeningInfo.filter((market: any) => {
        if (!market.nextOpening) return false;
        const nextDate = new Date(market.nextOpening.date);
        return (
          nextDate.getDate() === today.getDate() &&
          nextDate.getMonth() === today.getMonth() &&
          nextDate.getFullYear() === today.getFullYear()
        );
      });
    }

    return NextResponse.json({
      markets: filteredMarkets,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Markets API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch markets' },
      { status: 500 }
    );
  }
}
