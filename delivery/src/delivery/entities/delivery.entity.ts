
import { DeliveryStatus } from '../dto/delivery-statua.enum';

export class Delivery {
  id: number;
  orderId: number;
  status: DeliveryStatus;
}