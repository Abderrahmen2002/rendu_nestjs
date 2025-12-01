import { IsString, IsNotEmpty, IsEmail, IsBoolean,  } from 'class-validator';
export class CreateUserDto {
    @IsString()
    @IsNotEmpty({ message: "Le nom d'utilisateur ne doit pas être vide" })
    username: string;
    @IsEmail()
    @IsNotEmpty({ message: "L'adresse email ne doit pas être vide" })
    email: string;
    @IsString()
    status: string;
    @IsString()
    @IsNotEmpty({ message: "Le mot de passe ne doit pas être vide" })   
    password: string;
    @IsBoolean()    
    @IsNotEmpty({ message: "Le statut actif ne doit pas être vide" })
    active: boolean;
    
}