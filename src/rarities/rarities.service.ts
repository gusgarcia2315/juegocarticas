import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class RaritiesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.rarity.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }
}
