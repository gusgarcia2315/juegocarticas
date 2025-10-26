import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CardsModule } from './cards/cards.module';
import { TypesModule } from './types/types.module';
import { CitiesModule } from './cities/cities.module';
import { RaritiesModule } from './rarities/rarities.module';

@Module({
  imports: [CardsModule, TypesModule, CitiesModule, RaritiesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
