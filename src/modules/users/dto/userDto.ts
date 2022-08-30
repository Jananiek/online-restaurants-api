import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { Expose, Transform, TransformFnParams, Type } from 'class-transformer';
import { PurchaseOrderDto } from './purchaseOrdersDto';

export class UserDto {
  @Expose()
  @IsNumber()
  public id?: number;

  @Expose()
  @IsNotEmpty()
  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsString()
  public name: string;

  @Expose()
  @IsNumber()
  public cashBalance: number;

  @Expose()
  @Type(() => PurchaseOrderDto)
  public purchaseOrders?: PurchaseOrderDto[];
}
