import { NodeCompatibleEventEmitter } from "rxjs/internal/observable/fromEvent";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { PedidoProducto } from "../../pedido/entities/pedido.producto.entity";

@Entity('productos')

export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    precio:number;

    @Column()
    stock: number;

    @Column()
    image: string;

    @Column()
    description: string;

    @Column()
    estado: boolean;

    @ManyToOne(()=>Categoria, (cat)=>cat.producto)
    categoria: Categoria;
    
    @OneToMany(()=>PedidoProducto, pedprod=>pedprod.producto)
    pedidoProducto:PedidoProducto[];
}
