import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { CardsService } from './cards.service';
import { QueryCardsDto } from './dto/query-cards.dto';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get()
  findAll(@Query() query: QueryCardsDto) {
    return this.cardsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cardsService.findOne(id);
  }
}
