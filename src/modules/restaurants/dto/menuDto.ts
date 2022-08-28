import { IsString, IsNumber } from 'class-validator';
import { Expose } from 'class-transformer';

export class MenuDto {
  //in seed data id will not be in the input

  @Expose()
  @IsNumber()
  public restaurantId?: number;

  @Expose()
  @IsString()
  public dishName: string;

  @Expose()
  @IsNumber()
  public price: number;
}
