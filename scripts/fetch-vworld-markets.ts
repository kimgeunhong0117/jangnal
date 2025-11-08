import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { fetchMarketsFromVWorld, transformVWorldMarket } from '../lib/vworld/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌍 Starting VWorld market data collection...\n');

  const sidos = [
    '서울',
    '부산',
    '대구',
    '인천',
    '광주',
    '대전',
    '울산',
    '세종',
    '경기',
    '강원',
    '충북',
    '충남',
    '전북',
    '전남',
    '경북',
    '경남',
    '제주',
  ];

  let totalProcessed = 0;
  let totalSaved = 0;
  let totalErrors = 0;

  for (const sido of sidos) {
    console.log(`\n📍 Processing: ${sido}`);

    try {
      let page = 1;
      let hasMore = true;

      while (hasMore) {
        console.log(`  Fetching page ${page}...`);

        const vworldMarkets = await fetchMarketsFromVWorld(sido, page, 100);

        if (vworldMarkets.length === 0) {
          hasMore = false;
          break;
        }

        for (const vworldMarket of vworldMarkets) {
          totalProcessed++;

          try {
            const marketData = transformVWorldMarket(vworldMarket);

            if (!marketData) {
              console.log(`  ⚠️  Skipped: Invalid data for ${vworldMarket.st_nm || 'unknown'}`);
              totalErrors++;
              continue;
            }

            const existing = await prisma.market.findUnique({
              where: { vworldId: marketData.vworldId },
            });

            if (existing) {
              await prisma.market.update({
                where: { vworldId: marketData.vworldId },
                data: {
                  name: marketData.name,
                  address: marketData.address,
                  sido: marketData.sido,
                  sigungu: marketData.sigungu,
                  latitude: marketData.latitude,
                  longitude: marketData.longitude,
                  phone: marketData.phone,
                  openingRuleType: marketData.openingRuleType,
                  openingRuleData: marketData.openingRule as any,
                  needsVerification: marketData.openingRule.type === 'UNKNOWN',
                  lastSyncedAt: new Date(),
                },
              });
              console.log(`  ✅ Updated: ${marketData.name}`);
            } else {
              await prisma.market.create({
                data: {
                  name: marketData.name,
                  address: marketData.address,
                  sido: marketData.sido,
                  sigungu: marketData.sigungu,
                  latitude: marketData.latitude,
                  longitude: marketData.longitude,
                  phone: marketData.phone,
                  openingRuleType: marketData.openingRuleType,
                  openingRuleData: marketData.openingRule as any,
                  needsVerification: marketData.openingRule.type === 'UNKNOWN',
                  hasParking: false,
                  hasRestroom: false,
                  acceptsOnuriCard: false,
                  vworldId: marketData.vworldId,
                  lastSyncedAt: new Date(),
                },
              });
              console.log(`  ✅ Created: ${marketData.name}`);
            }

            totalSaved++;
          } catch (error) {
            console.error(`  ❌ Error processing market:`, error);
            totalErrors++;
          }

          await new Promise((resolve) => setTimeout(resolve, 100));
        }

        if (vworldMarkets.length < 100) {
          hasMore = false;
        } else {
          page++;
        }

        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      console.log(`  ✓ Completed ${sido}`);
    } catch (error) {
      console.error(`  ❌ Error fetching ${sido}:`, error);
      totalErrors++;
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log('📊 Collection Summary:');
  console.log(`  Total Processed: ${totalProcessed}`);
  console.log(`  Total Saved: ${totalSaved}`);
  console.log(`  Total Errors: ${totalErrors}`);
  console.log('='.repeat(60));
  console.log('\n🎉 VWorld market data collection completed!');
}

main()
  .catch((e) => {
    console.error('❌ Fatal error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
