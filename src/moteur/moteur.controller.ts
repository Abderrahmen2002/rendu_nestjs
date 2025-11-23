import { Controller, Get } from '@nestjs/common';
import { MoteurService } from './moteur.service';

@Controller('moteur')
export class MoteurController {
    constructor(private readonly  moteurService:MoteurService) {}
    @Get('/start')
    StartMoteur(){
        this.moteurService.getMoteurStatus();
        return 'Moteur started';
    }
}
