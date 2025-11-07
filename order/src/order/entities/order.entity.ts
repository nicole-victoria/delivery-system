import { OrderStatus } from './order-status.enum';
export class Order{
    id: number;
    items: number[];
    total: number;
    status: OrderStatus;
}