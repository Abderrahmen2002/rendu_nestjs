import { Module } from '@nestjs/common';
import { MessagessController } from './messagess.controller';
import { Type } from 'class-transformer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { MessagesService } from './message.service';

@Module({
  imports:[TypeOrmModule.forFeature([Message])],
  providers:[MessagesService],
  controllers: [MessagessController]
})
export class MessagesModule {}
