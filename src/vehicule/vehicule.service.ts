import { Injectable } from '@nestjs/common';
import { VehiculeRepository } from './vehicule.repository';
import { PhareService } from 'src/phare/phare.service';
import { AudioService } from 'src/audio/audio.service';

@Injectable()
export class VehiculeService {
    constructor(private readonly vehiculeRepository: VehiculeRepository, private readonly phareService: PhareService, private readonly audioService: AudioService) {}
    operateVehicule(){
        this.phareService.turnOnPhare();
        this.audioService.playMusic();
        this.vehiculeRepository.operate();
        

    }
}
