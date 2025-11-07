import { Controller, Get, Post, Body, Put, Param } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { CreateDeliveryDto } from './dto/create-delivery.dto';
import { DeliveryStatus } from './dto/delivery-statua.enum';

@Controller('delivery')
export class DeliveryController {
  constructor(private readonly deliveryService: DeliveryService) {}

  @Get()
  findAll() {
    return this.deliveryService.findAll();
  }

  @Post()
  startDelivery(@Body() createDeliveryDto: CreateDeliveryDto) {
    return this.deliveryService.startDelivery(createDeliveryDto);
  }

  @Put(':id/status/:status')
  updateStatus(@Param('id') id: number, @Param('status') status: DeliveryStatus) {
    return this.deliveryService.updateDeliveryStatus(Number(id), status);
  }
}
