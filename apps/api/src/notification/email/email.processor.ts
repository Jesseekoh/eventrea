import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { EmailService } from './email.service';

export interface EmailJobData {
  to: string;
  subject: string;
  html: string;
}

@Processor('email')
export class EmailProcessor extends WorkerHost {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(private readonly emailService: EmailService) {
    super();
  }

  async process(job: Job<EmailJobData>): Promise<void> {
    this.logger.log(`Processing email job ${job.id} [${job.name}]`);

    try {
      await this.emailService.send(job.data);
    } catch (err) {
      this.logger.error(`Email job ${job.id} failed: ${err.message}`);
      throw err; // BullMQ will retry based on queue config
    }
  }
}
