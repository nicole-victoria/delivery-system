import { Injectable, NotFoundException } from '@nestjs/common';
import { Order } from './entities/order.entity';
import { OrderStatus } from './entities/order-status.enum';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrderService {
  private orders: Order[] = [];
  private idCounter = 1;

  constructor(private readonly httpService: HttpService) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {

    const menuItems = await Promise.all(
      createOrderDto.items.map(async (id) => {
        const response = await firstValueFrom(
          this.httpService.get(`http://localhost:3001/menu/${id}`), 
        );
        return response.data; 
      }),
    );

    // Calcula o total somando os preços
    const total = menuItems.reduce((acc, item) => acc + item.price, 0);

    //  Cria o pedido
    const newOrder: Order = {
      id: this.idCounter++,
      items: createOrderDto.items,
      total,
      status: OrderStatus.PENDING,
    };

    this.orders.push(newOrder);
    return newOrder;
  }

  findAll(): Order[] {
    return this.orders;
  }

  findOne(id: number): Order{
    const order = this.orders.find(order => order.id === Number(id));
    if (!order) throw new NotFoundException(`Pedido com ID ${id} não encontrado`);
    return order;
  }

  update(id: number, updateOrderDto: UpdateOrderDto): Order {
    const order = this.findOne(id);
    if (!order) throw new NotFoundException(`Pedido com ID ${id} não encontrado`);
    Object.assign(order, updateOrderDto);
    return order;
  }

  updateStatus(id: number, status: OrderStatus): Order {
    const order = this.orders.find((o) => o.id === Number(id));
    if (!order) throw new NotFoundException(`Pedido ${id} não encontrado`);

    // Valida Status
    const validStatuses = Object.values(OrderStatus);
    if (!validStatuses.includes(status)) {
        throw new NotFoundException(`Status inválido: ${status}`);
    }

    order.status = status;
    return order;
    }
}
