import { Injectable } from "@nestjs/common";

@Injectable()
export class MoteurRepository {

    private status: string = 'off';
    start(){
        console.log('Moteur started');
    }

    getStatus(){
        this.status = 'on';
        return this.status;
    }
}