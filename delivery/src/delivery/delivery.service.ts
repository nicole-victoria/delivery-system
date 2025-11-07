import { Injectable, HttpServer } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Delivery } from './entities/delivery.entity';
import { CreateDeliveryDto } from './dto/create-delivery.dto';
import { DeliveryStatus } from './dto/delivery-statua.enum';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class DeliveryService {
  private deliveries: Delivery[] = [];
  private idCounter = 1;

  constructor(private readonly httpService: HttpService) {}

  async startDelivery(createDeliveryDto: CreateDeliveryDto): Promise<Delivery> {
    const newDelivery: Delivery = {
      id: this.idCounter++,
      orderId: createDeliveryDto.orderId,
      status: DeliveryStatus.INROUTE,
    };
    this.deliveries.push(newDelivery);

    try {
      await firstValueFrom(
        this.httpService.put(
          `http://localhost:3002/order/${createDeliveryDto.orderId}/status/${DeliveryStatus.INROUTE}`,
        ),
      );
    } catch (error) {
      console.error('Erro ao atualizar status do pedido:', error.message);
    }

    return newDelivery;
  }

  async updateDeliveryStatus(id: number, status: DeliveryStatus): Promise<Delivery> {
  const delivery = this.deliveries.find((d) => d.id === Number(id));

  if (!delivery) {
    throw new Error(`Delivery com ID ${id} não encontrado`);
  }

  delivery.status = status;

  // Atualiza também o status do pedido no OrderService
  try {
    await firstValueFrom(
      this.httpService.put(
        `http://localhost:3002/order/${delivery.orderId}/status/${status}`,
      ),
    );
  } catch (error) {
    console.error('Erro ao atualizar status do pedido:', error.message);
  }

  return delivery;
}


  findAll(): Delivery[] {
    return this.deliveries;
  }
}
