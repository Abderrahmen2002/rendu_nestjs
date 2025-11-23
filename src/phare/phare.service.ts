import { Injectable } from '@nestjs/common';
import { PhareRepository } from './phare.repository';
import { GenerateurService } from 'src/generateur/generateur.service';


@Injectable()
export class PhareService {
    constructor(private readonly phareRepository: PhareRepository, private readonly generatorService: GenerateurService) {}

    turnOnPhare(){
        this.generatorService.generatePower();
        this.phareRepository.turnOn();
        
    }
}
