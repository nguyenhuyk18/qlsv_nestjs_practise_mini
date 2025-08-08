
import { Register } from "../../register/entities/register.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Subject {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    number_of_credit: number;

    @OneToMany(() => Register, (register) => register.subject)
    registers: Register[]
}
