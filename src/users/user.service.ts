import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { In, MongoRepository, Not, Repository } from "typeorm";
import { ObjectId } from "mongodb";

@Injectable()
export class UserService{
    constructor(@InjectRepository(User) private userRepository: MongoRepository<User>){}

    async create(email:string, password:string, active:boolean):Promise<User>{
        try{
            const user=this.userRepository.create({email,password,active});
            await this.userRepository.save(user);
            return user;   
        }catch(error){
            console.error('Error');
            throw new InternalServerErrorException('Could not create user');
        }
    }

    async findAll(): Promise<User[]> {
  const list = await this.userRepository.find();
  
  

  return list;
}


    async findOnebyId(id:ObjectId):Promise<User>{
        try{
            const user=await this.userRepository.findOne({where: { _id: ObjectId }});
            if(!user){ 
                throw new NotFoundException('User not found');
            }
            return user;
        }catch(error){
            console.error('Error');
            throw new InternalServerErrorException('Could not retrieve user');
        }
    }
}