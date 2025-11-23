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
@Global()
@Module({
  imports: [MessagesModule, UsersModule, MoteurModule, VehiculeModule, GenerateurModule, PhareModule, AudioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
