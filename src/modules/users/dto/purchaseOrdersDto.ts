import { IsString, IsNumber } from 'class-validator';
import { Expose, Transform, TransformFnParams, Type } from 'class-transformer';
import { UserDto } from './userDto';
import { MenuDto } from '../../restaurants/dto/menuDto';

export class PurchaseOrderDto {
  @Expose()
  @IsNumber()
  public id?: number;

  @Expose()
  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsString()
  public dishName: string;

  @Expose()
  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsString()
  public restaurantName: string;

  @Expose()
  @IsNumber()
  public transactionAmount: number;

  @Expose()
  @Type(() => Date)
  public transactionDate: Date;

  @Expose()
  @IsString()
  public status?: string;

  @Expose()
  @Type(() => UserDto)
  public user: UserDto;

  @Expose()
  @Type(() => MenuDto)
  public menu: MenuDto;
}
