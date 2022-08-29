import { IsString, IsNumber, IsEnum } from 'class-validator';
import { Expose } from 'class-transformer';
import { PurchaseOrderStatus } from '../../../utils/constants/enums';

export class CreateOrderDto {
  @Expose()
  @IsString()
  public dishName: string;

  @Expose()
  @IsString()
  public restaurantName: string;

  @Expose()
  @IsNumber()
  public transactionAmount: number;

  @Expose()
  @IsEnum(PurchaseOrderStatus)
  @IsString()
  public status: PurchaseOrderStatus;

  @Expose()
  @IsNumber()
  public userId: number;
}
