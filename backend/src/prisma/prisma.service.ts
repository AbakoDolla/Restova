import { Injectable } from '@nestjs/common';
import type { OnModuleDestroy, OnModuleInit } from '@nestjs/common';

interface PrismaClientLifecycle {
  $connect(): Promise<void>;
  $disconnect(): Promise<void>;
}

type PrismaClientConstructor = new () => PrismaClientLifecycle;

class MissingPrismaClient implements PrismaClientLifecycle {
  async $connect(): Promise<void> {
    throw new Error('Prisma Client is not generated. Run `pnpm db:generate` before starting the API.');
  }

  async $disconnect(): Promise<void> {}
}

function loadPrismaClient(): PrismaClientConstructor {
  try {
    // Prisma generation is intentionally not required for static CI checks in
    // Sprint 0. Runtime environments generate the client before starting.
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- optional generated module
    const prisma = require('@prisma/client') as { PrismaClient?: PrismaClientConstructor };
    return prisma.PrismaClient ?? MissingPrismaClient;
  } catch {
    return MissingPrismaClient;
  }
}

const PrismaClientBase = loadPrismaClient();

@Injectable()
export class PrismaService extends PrismaClientBase implements OnModuleInit, OnModuleDestroy {
  async onModuleInit(): Promise<void> {
    // Unit tests and static builds do not need a live database. Runtime
    // environments must always provide DATABASE_URL and connect eagerly.
    if (!process.env.DATABASE_URL) return;
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    if (!process.env.DATABASE_URL) return;
    await this.$disconnect();
  }
}
