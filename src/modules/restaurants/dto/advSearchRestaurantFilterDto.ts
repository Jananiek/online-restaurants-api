import { IsNumber, IsString, Min } from 'class-validator';
import { Expose } from 'class-transformer';

export class AdvSearchRestaurantFilterDto {
  @Expose()
  @IsNumber()
  page: number;

  @Expose()
  @IsNumber()
  pageSize: number;

  @Expose()
  @Min(0)
  @IsNumber()
  minPrice?: number;

  @Expose()
  @IsNumber()
  maxPrice?: number;

  @Expose()
  @IsNumber()
  numberOfDishes: number;

  @Expose()
  @IsString()
  isMoreThan: string;
}
