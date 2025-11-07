import { ArrayNotEmpty, IsArray, IsEnum, IsOptional } from 'class-validator';
import { OrderStatus } from '../entities/order-status.enum';

export class CreateOrderDto {
  @IsArray()
  @ArrayNotEmpty()
  items: number[];

  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;
}