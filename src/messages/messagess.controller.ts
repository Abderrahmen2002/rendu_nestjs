import { Body, Controller, Get, Injectable, Param, Post } from '@nestjs/common';
import { MessageDTO } from './dtos/create-messages.dto';
import { In } from 'typeorm';
import { MessagesService } from './message.service';
@Injectable()
@Controller('messages')
export class MessagessController {
    /*@Get()
    listMessages() {}

    @Get(':id')
    getMessage(@Param("id") id:string) {
        //yaffichi fil console taa el server 
        console.log(id)
        //yaffichi fil console taa el site
        return {id}
    }
*/

    constructor(private readonly messagesService:MessagesService){}
    @Post()
    createMessage(@Body() body:MessageDTO) {
        
        return this.messagesService.create(body.content, body.status);
    }
    @Get()      
    getAllMessages(){   
        return this.messagesService.findAll();          
    }
}
