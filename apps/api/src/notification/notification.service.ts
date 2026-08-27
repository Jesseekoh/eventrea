import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import { EmailJobData } from './email/email.processor';

@Injectable()
export class NotificationService {
  private readonly frontendUrl: string;

  constructor(
    @InjectQueue('email') private readonly emailQueue: Queue,
    private readonly configService: ConfigService,
  ) {
    this.frontendUrl = this.configService.getOrThrow<string>('FRONTEND_URL');
  }

  // ── Email helpers ───────────────────────────────────────────────────────────

  private async enqueueEmail(name: string, data: EmailJobData): Promise<void> {
    await this.emailQueue.add(name, data);
  }

  async sendVerificationEmail(to: string, token: string): Promise<void> {
    const verifyUrl = `${this.frontendUrl}/verify-email?token=${token}`;

    await this.enqueueEmail('verify-email', {
      to,
      subject: 'Verify your email — Eventrea',
      html: `
        <h2>Welcome to Eventrea!</h2>
        <p>Click the link below to verify your email address:</p>
        <p><a href="${verifyUrl}">Verify Email</a></p>
        <p>If you didn't create an account, you can ignore this email.</p>
      `,
    });
  }

  async sendResetPasswordEmail(to: string, token: string): Promise<void> {
    const resetUrl = `${this.frontendUrl}/reset-password?token=${token}`;

    await this.enqueueEmail('reset-password', {
      to,
      subject: 'Reset your password — Eventrea',
      html: `
        <h2>Password Reset</h2>
        <p>Click the link below to reset your password:</p>
        <p><a href="${resetUrl}">Reset Password</a></p>
        <p>This link expires in 1 hour. If you didn't request this, ignore this email.</p>
      `,
    });
  }

  async sendOrderConfirmationEmail(
    to: string,
    data: { eventTitle: string; quantity: number; orderId: string },
  ): Promise<void> {
    await this.enqueueEmail('order-confirmation', {
      to,
      subject: `Order confirmed — ${data.eventTitle}`,
      html: `
        <h2>Your order is confirmed!</h2>
        <p>You've got <strong>${data.quantity} ticket(s)</strong> for <strong>${data.eventTitle}</strong>.</p>
        <p>Order ID: ${data.orderId}</p>
        <p>Check your tickets in your Eventrea dashboard.</p>
      `,
    });
  }

  // ── Push notifications (future) ─────────────────────────────────────────────

  // async sendPushNotification(...) { }
}
