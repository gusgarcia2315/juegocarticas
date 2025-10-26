import { IsOptional, IsString, IsNumberString } from 'class-validator';

export class QueryCardsDto {
  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  rarity?: string;

  @IsOptional()
  @IsNumberString()
  minPower?: string;
}
