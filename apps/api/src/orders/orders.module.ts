import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TicketsModule } from 'src/tickets/tickets.module';

@Module({
  imports: [TicketsModule],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}
