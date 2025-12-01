import { Body, Controller, Delete, Get, Header, Headers, Param, Patch, Post, Query } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { UserService } from './user.service';
import { ObjectId } from 'mongodb';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UserService) { }
    @Post("/add")
    create(@Body() data){
        return this.userService.create(data.email, data.password, data.active);           
    }  

    @Get("/all")
    find(){
        return this.userService.findAll();
    }

    @Get("/:id")
    findOne(@Param('id') id: ObjectId){
        return this.userService.findOnebyId(id);
    }  
/*
    private users = [
{ id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
{ id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
{ id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
{ id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
];

@Get()
getAllUsers(@Query('status') status:string) {
    if(status) {
        return this.users.filter(user => user.status === status);
    }
    return this.users;
}

@Get(':id')
getUser(@Param('id') id:Number){
    return this.users.find(user => user.id === Number(id));

}

@Post()
create(@Body() createUserDto: CreateUserDto, @Headers('authorization') authHeader: string) {
console.log('Authorization:', authHeader);
const newUser = { id: Date.now(), ...createUserDto };
this.users.push(newUser);
return newUser;
}

@Patch('/:id')
update (@Param('id') id: number, @Body() updateUserDto: CreateUserDto) {
const user=this.users. find (user=>user.id===Number(id))
if(user) {
user.username=updateUserDto.username
 user.email=updateUserDto.email
user.status=updateUserDto.status
return user
}
return null
}

@Delete('/:id')
remove(@Param('id') id: number){
const index = this.users.findIndex(user => user.id === Number(id));
if (index !== -1) {
return this.users.splice(index, 1)[0];
}
return null;
}

@Get('active/:status')
getActiveUsers(@Param('status') status: string){
return this.users.filter(user => user.status === status);
}*/
     
}