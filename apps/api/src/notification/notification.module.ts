import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { EmailProcessor } from './email/email.processor';
import { EmailService } from './email/email.service';
import { ResendProvider } from './email/resend.provider';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'email',
    }),
  ],
  providers: [
    // Email
    ResendProvider,
    EmailService,
    EmailProcessor,

    // Notification facade (used by other modules)
    NotificationService,
  ],
  exports: [NotificationService],
})
export class NotificationModule {}
