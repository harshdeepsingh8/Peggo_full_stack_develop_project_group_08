import 'dotenv/config';
import { prisma } from '../src/prisma';

const routeNames = [
  'Route 11 - Portage',
  'Route 18 - North Main',
  'Route 21 - Portage Express',
  'Route 47 - Transcona',
  'Route 60 - Pembina',
  'Route 75 - University',
  'Route 16 - Selkirk',
  'Route 19 - Marion',
  'Route 24 - Ness',
  'Route 36 - Northwest Super Express',
];

async function main() {
  for (const routeName of routeNames) {
    await prisma.busRoute.upsert({
      where: { routeName },
      update: {},
      create: { routeName }
    });
  }
}

main().finally(async () => {
  await prisma.$disconnect();
});