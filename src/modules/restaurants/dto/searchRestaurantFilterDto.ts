import { IsNumber, IsString } from 'class-validator';
import { Expose } from 'class-transformer';

export class SearchRestaurantFilterDto {
  @Expose()
  @IsNumber()
  page: number;

  @Expose()
  @IsNumber()
  pageSize: number;

  @Expose()
  @IsString()
  searchTerm?: string;
}
