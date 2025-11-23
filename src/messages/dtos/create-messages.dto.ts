import { IsString } from "class-validator";

export class MessageDTO {
    @IsString()
    nom:string
    @IsString()
    prenom:string

}