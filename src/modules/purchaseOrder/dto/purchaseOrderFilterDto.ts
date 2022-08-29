import { IsNumber, IsString } from 'class-validator';
import { Expose } from 'class-transformer';

export class PurchaseOrderFilterDto {
  @Expose()
  @IsNumber()
  page: number;

  @Expose()
  @IsNumber()
  pageSize: number;

  @Expose()
  @IsString()
  dishName: string;

  @Expose()
  @IsString()
  restaurantName: string;
}
