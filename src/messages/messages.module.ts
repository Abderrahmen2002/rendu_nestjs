import { Module } from '@nestjs/common';
import { MessagessController } from './messagess.controller';

@Module({
  controllers: [MessagessController]
})
export class MessagesModule {}
