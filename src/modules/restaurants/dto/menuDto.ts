import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { Expose, Transform, TransformFnParams } from 'class-transformer';

export class MenuDto {
  //in seed data id will not be in the input

  @Expose()
  @IsNumber()
  public restaurantId?: number;

  @Expose()
  @IsNotEmpty()
  @Transform(({ value }: TransformFnParams) => value?.trim())
  @IsString()
  public dishName: string;

  @Expose()
  @IsNumber()
  public price: number;
}
