import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { QueryCardsDto } from './dto/query-cards.dto';

@Injectable()
export class CardsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: QueryCardsDto) {
    const where: any = {};

    if (query.type) {
      where.type = {
        name: query.type,
      };
    }

    if (query.city) {
      where.city = {
        name: query.city,
      };
    }

    if (query.rarity) {
      where.rarity = {
        name: query.rarity,
      };
    }

    if (query.minPower) {
      where.powerLevel = {
        gte: parseInt(query.minPower),
      };
    }

    return this.prisma.card.findMany({
      where,
      include: {
        type: true,
        city: true,
        rarity: true,
      },
      orderBy: {
        powerLevel: 'desc',
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.card.findUnique({
      where: { id },
      include: {
        type: true,
        city: true,
        rarity: true,
      },
    });
  }
}
