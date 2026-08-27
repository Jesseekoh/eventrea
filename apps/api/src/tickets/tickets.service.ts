import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as crypto from 'crypto';
import { TicketStatus } from '@eventrea/prisma';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  private generateTicketCode(): string {
    return crypto.randomBytes(6).toString('hex');
  }

  async createTickets(
    orderId: string,
    userId: string,
    eventId: string,
    quantity: number,
    prismaClient?: any,
  ) {
    const client = prismaClient || this.prisma;
    const ticketsData = Array.from({ length: quantity }).map(() => ({
      code: this.generateTicketCode(),
      userId,
      eventId,
      orderId,
    }));

    await client.ticket.createMany({ data: ticketsData });

    return client.ticket.findMany({ where: { orderId } });
  }

  async findByOrder(orderId: string) {
    return this.prisma.ticket.findMany({
      where: { orderId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.ticket.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getByCode(code: string) {
    const ticket = await this.prisma.ticket.findUnique({ where: { code } });
    if (!ticket) throw new NotFoundException('Ticket not found');
    return ticket;
  }

  // Validate a ticket by code. Marks it as USED and records validator.
  // Uses transaction to prevent race conditions during validation.
  async validateTicket(code: string, validatorId: string) {
    return this.prisma.$transaction(async (tx) => {
      // Fetch ticket for validation
      const ticket = await tx.ticket.findUnique({ where: { code } });
      if (!ticket) throw new NotFoundException('Ticket not found');

      if (ticket.status === TicketStatus.CANCELLED) {
        throw new BadRequestException('Ticket is cancelled');
      }
      if (ticket.status === TicketStatus.USED) {
        throw new ConflictException('Ticket already used');
      }
      if (ticket.status !== TicketStatus.VALID) {
        throw new BadRequestException('Ticket is not valid');
      }

      // Mark ticket as USED atomically
      return tx.ticket.update({
        where: { code },
        data: {
          status: TicketStatus.USED,
          validatedAt: new Date(),
          validatedBy: validatorId,
        },
      });
    });
  }
}
