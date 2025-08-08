import { Student } from "../../student/entities/student.entity";
import { Subject } from "../../subject/entities/subject.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Register {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    score: number;

    @ManyToOne(() => Student, (student) => student.registers, {
        onDelete: "RESTRICT",  // set ở thằng con
        onUpdate: "RESTRICT"
    })
    student: Student;

    @ManyToOne(() => Subject, (subject) => subject.registers, {
        onDelete: "RESTRICT",  // set ở thằng con
        onUpdate: "RESTRICT"
    })
    subject: Subject;

}
