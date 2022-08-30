import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Expose, Transform, TransformFnParams, Type } from 'class-transformer';
import { MenuDto } from './menuDto';
import { OpeningPeriodDto } from './openPeriodDto';

export class RestaurantDto {
  @Expose()
  @IsNotEmpty()
  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsString()
  public restaurantName: string;

  @Expose()
  @IsNumber()
  public cashBalance: number;

  @Expose()
  @Type(() => MenuDto)
  public menus?: MenuDto[];

  @Expose()
  @Type(() => OpeningPeriodDto)
  public openingPeriod?: OpeningPeriodDto[];
}
