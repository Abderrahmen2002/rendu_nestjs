import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MessageDTO } from './dtos/create-messages.dto';

@Controller('messages')
export class MessagessController {
    @Get()
    listMessages() {}

    @Get(':id')
    getMessage(@Param("id") id:string) {
        //yaffichi fil console taa el server 
        console.log(id)
        //yaffichi fil console taa el site
        return {id}
    }

    @Post()
    createMessage(@Body() body:MessageDTO) {
        console.log(body)
        return {body}
    }
}
