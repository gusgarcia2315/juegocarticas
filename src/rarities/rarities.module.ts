import { Module } from '@nestjs/common';
import { RaritiesController } from './rarities.controller';
import { RaritiesService } from './rarities.service';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [RaritiesController],
  providers: [RaritiesService, PrismaService],
})
export class RaritiesModule {}
