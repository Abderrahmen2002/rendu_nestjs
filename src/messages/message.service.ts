import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class MessagesService {
    constructor(@InjectRepository(Message) private messageRepository: Repository<Message>){}

    async create(content: string, status: string):Promise<Message>{
        try{
            const message = this.messageRepository.create({ content, status })
            await this.messageRepository.save(message)
            return message
            }catch(error){
                console.error('Error');
                throw new InternalServerErrorException('Could not create message'); 
        } 
    }
    findAll(){      
        return this.messageRepository.find();       
}
}