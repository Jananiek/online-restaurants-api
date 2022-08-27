import { IsString } from 'class-validator';
import { Expose, Type } from 'class-transformer';
import { MenuDto } from './menuDto';
import { OpeningPeriodDto } from './openPeriodDto';

export class RestaurantDto {
  @Expose()
  @IsString()
  public restaurantName: string;

  @Expose()
  @IsString()
  public cashBalance: string;

  @Expose()
  @Type(() => MenuDto)
  public menus?: MenuDto[];

  @Expose()
  @Type(() => OpeningPeriodDto)
  public openingPeriod?: OpeningPeriodDto[];
}
