import { Injectable, Inject, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { RESEND_CLIENT } from './resend.provider';

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly fromAddress: string;

  constructor(
    @Inject(RESEND_CLIENT) private readonly resend: Resend,
    private readonly configService: ConfigService,
  ) {
    this.fromAddress =
      this.configService.get<string>('RESEND_FROM_ADDRESS') ||
      'Eventrea <onboarding@resend.dev>';
  }

  async send(options: SendEmailOptions): Promise<void> {
    const { to, subject, html } = options;

    this.logger.log(`Sending email to ${to} — "${subject}"`);

    const { data, error } = await this.resend.emails.send({
      from: this.fromAddress,
      to,
      subject,
      html,
    });

    if (error) {
      this.logger.error(`Failed to send email to ${to}: ${error.message}`);
      throw new Error(error.message);
    }

    this.logger.log(`Email sent to ${to} — Resend ID: ${data?.id}`);
  }
}
