// Prisma Client Singleton with graceful dynamic initialization

let PrismaClientClass: any;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const prismaPkg = require('@prisma/client');
  PrismaClientClass = prismaPkg.PrismaClient || class MockPrismaClient {};
} catch (e) {
  PrismaClientClass = class MockPrismaClient {};
}

declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: any | undefined;
}

export const db: any = globalThis.prismaGlobal ?? new PrismaClientClass({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = db;
}

export default db;
