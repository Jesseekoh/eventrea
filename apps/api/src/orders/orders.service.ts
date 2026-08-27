import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, OrderStatus } from '@eventrea/prisma';
import { TicketsService } from '../tickets/tickets.service';
import * as crypto from 'crypto';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ticketsService: TicketsService,
  ) {}

  private generateTicketCode(): string {
    return crypto.randomBytes(6).toString('hex');
  }

  // Create an order and generate tickets (max 5 tickets per order)
  async createOrder(userId: string, eventId: string, quantity = 1) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new BadRequestException('Quantity must be a positive integer');
    }

    if (quantity > 5) {
      throw new BadRequestException('Maximum 5 tickets allowed per order');
    }

    // Check if event exists and is not deleted
    const event = await this.prisma.event.findFirst({
      where: { id: eventId, deletedAt: null },
    });
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    // Check capacity if set
    if (event.capacity) {
      const sold = await this.prisma.ticket.count({ where: { eventId } });
      if (sold + quantity > event.capacity) {
        throw new ConflictException('Not enough tickets available');
      }
    }

    const totalAmount = (event.price || 0) * quantity;

    // Use transaction to ensure atomicity: either both order and tickets are created, or neither
    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId,
          eventId,
          quantity,
          totalAmount,
          currency: event.currency || 'USD',
        },
      });

      // Create tickets within the same transaction
      const ticketsData = Array.from({ length: quantity }).map(() => ({
        code: this.generateTicketCode(),
        userId,
        eventId,
        orderId: order.id,
      }));

      await tx.ticket.createMany({ data: ticketsData });

      // Return order with tickets and event
      return tx.order.findUnique({
        where: { id: order.id },
        include: { tickets: true, event: true },
      });
    });
  }

  async findAll(userId?: string) {
    const where: Prisma.OrderWhereInput = {};
    if (userId) where.userId = userId;

    return this.prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { tickets: true, event: true },
    });
  }

  async findOne(id: string, userId?: string) {
    const where: Prisma.OrderWhereUniqueInput | Prisma.OrderWhereInput = userId
      ? { id, userId }
      : { id };

    const order = await this.prisma.order.findFirst({
      where: where as Prisma.OrderWhereInput,
      include: { tickets: true, event: true },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(
    id: string,
    userId: string,
    data: Partial<Prisma.OrderUpdateInput>,
  ) {
    const order = await this.findOne(id, userId);

    // Only allow changing some fields (for safety). Prevent changing quantity here.
    const allowed: Partial<Prisma.OrderUpdateInput> = {};
    if (data.status) allowed.status = data.status as OrderStatus;
    if (data.paymentReference)
      allowed.paymentReference = data.paymentReference as any;
    if (data.paymentChannel)
      allowed.paymentChannel = data.paymentChannel as any;
    if (data.paidAt) allowed.paidAt = data.paidAt as any;

    return this.prisma.order.update({ where: { id }, data: allowed });
  }

  async remove(id: string, userId: string) {
    const order = await this.findOne(id, userId);

    return this.prisma.order.delete({ where: { id } });
  }
}
