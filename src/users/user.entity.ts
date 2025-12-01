import { ObjectId } from "mongodb";
import { Column, Entity, ObjectIdColumn } from "typeorm";

@Entity()
export class User {
    @ObjectIdColumn()
    id:ObjectId

    @Column()
    password:string

    @Column({default : false})
    active:boolean

    @Column()
    email:string    

}