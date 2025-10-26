import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TypesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.cardType.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }
}
