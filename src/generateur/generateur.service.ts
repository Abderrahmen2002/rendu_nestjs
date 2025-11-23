import { Injectable } from '@nestjs/common';
import { MoteurRepository } from 'src/moteur/moteur.repository';

@Injectable()
export class GenerateurService {
    constructor(private readonly moteurRepository: MoteurRepository) {}

    generatePower(){
        this.moteurRepository.start();
        console.log('Generating power...');
    }
}
