import { IsNumber, IsString } from 'class-validator';
import { Expose } from 'class-transformer';

export class OpenRestaurantFilterDto {
  @Expose()
  @IsNumber()
  page: number;

  @Expose()
  @IsNumber()
  pageSize: number;

  @Expose()
  @IsString()
  seekTime: string;

  @Expose()
  @IsString()
  seekDate: string;
}
