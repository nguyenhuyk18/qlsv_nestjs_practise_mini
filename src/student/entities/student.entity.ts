
import { Register } from '../../register/entities/register.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, OneToMany } from 'typeorm';


@Entity()
export class Student {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    birthday: string;

    @Column()
    gender: string;

    @OneToMany(() => Register, (register) => register.student)
    registers: Register[]
}