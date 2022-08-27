import { IsString, IsNumber, Min, Max } from 'class-validator';
import { Expose, Type } from 'class-transformer';

export class OpeningPeriodDto {
  // @Expose()
  // @IsString()
  // restaurantId: string;

  @Expose()
  @IsNumber()
  @Min(0)
  @Max(6)
  dayOfTheWeek: number;

  @Expose()
  @IsString()
  openTime: string;

  @Expose()
  @IsString()
  closeTime: string;

  @Expose()
  @Type(() => Date)
  public validFrom: Date;

  @Expose()
  @Type(() => Date)
  public validThru: Date;
}
