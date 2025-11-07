import { Module } from '@nestjs/common';
import { DeliveryController } from './delivery.controller';
import { DeliveryService } from './delivery.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  controllers: [DeliveryController],
  providers: [DeliveryService],
  imports:[HttpModule]
})
export class DeliveryModule {}
