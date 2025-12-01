import { Global, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MessagesModule } from './messages/messages.module';
import { UsersModule } from './users/users.module';
import { MoteurModule } from './moteur/moteur.module';
import { VehiculeModule } from './vehicule/vehicule.module';
import { GenerateurModule } from './generateur/generateur.module';
import { PhareModule } from './phare/phare.module';
import { AudioModule } from './audio/audio.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './messages/message.entity';
import { User } from './users/user.entity';
@Global()
@Module({
  imports: [ TypeOrmModule.forRoot({
type: 'mongodb', // Déclare que c'est MongoDB
host: 'localhost', // L'adresse de ton serveur MongoDB
port: 27017, // Le port de MongoDB
database: 'test', // Nom de la base de données
entities: [Message,User], // Liste des entités
synchronize: true, // Synchroniser les entités avec la BD
}),MessagesModule, UsersModule, MoteurModule, VehiculeModule, GenerateurModule, PhareModule, AudioModule,
   ],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
