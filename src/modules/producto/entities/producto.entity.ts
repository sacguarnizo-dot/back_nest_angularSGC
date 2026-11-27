import { NodeCompatibleEventEmitter } from "rxjs/internal/observable/fromEvent";
import { Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('productos')

export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    nombre: string;

    precio:string;
}
