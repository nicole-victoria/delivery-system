
import { IsNumber, IsEnum } from 'class-validator';

export class CreateDeliveryDto{
    @IsNumber()
    orderId: number;

}