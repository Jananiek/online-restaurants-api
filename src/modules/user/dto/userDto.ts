import { IsString, IsNumber } from 'class-validator';
import { Expose, Type } from 'class-transformer';
import { PurchaseOrderDto } from './purchaseOrdersDto';

export class UserDto {
  @Expose()
  @IsString()
  public name: string;

  @Expose()
  @IsNumber()
  public cashBalance: number;

  @Expose()
  @Type(() => PurchaseOrderDto)
  public purchaseOrders?: PurchaseOrderDto[];
}
