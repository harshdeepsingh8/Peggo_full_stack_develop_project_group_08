import 'dotenv/config';
import { prisma } from '../src/prisma';
import { favouriteRoutesService } from '../src/services/favouriteRoutesService';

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
  const existing = await favouriteRoutesService.getAll();
  const savedNames = new Set(existing.map((route) => route.routeName));

  for (const routeName of routeNames) {
    if (!savedNames.has(routeName)) {
      await favouriteRoutesService.create(routeName);
    }
  }
}

main().finally(async () => {
  await prisma.$disconnect();
});