import { IsString, IsNumber, Min, Max } from 'class-validator';
import { Expose, Type } from 'class-transformer';
import { RestaurantDto } from './restaurantDto';

export class OpeningPeriodDto {
  @Expose()
  @IsNumber()
  @Min(0)
  @Max(6)
  dayOfTheWeek?: number;

  @Expose()
  @IsString()
  openTime: string;

  @Expose()
  @IsString()
  closeTime: string;

  @Expose()
  @Type(() => RestaurantDto)
  public restaurant?: RestaurantDto;

  @Expose()
  @Type(() => Date)
  public validFrom: Date;

  @Expose()
  @Type(() => Date)
  public validThru: Date;
}
