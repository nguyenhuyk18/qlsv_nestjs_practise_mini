import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
// import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class StudentService {

  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) { }

  create(createStudentDto: CreateStudentDto) {
    try {
      const rs: any = this.studentRepository.insert({
        birthday: createStudentDto.birthday,
        gender: createStudentDto.gender,
        name: createStudentDto.name
      })
      return rs;
    } catch (err) {
      console.log(err);
      return false;
    }

  }

  async findAll() {
    try {
      const rs = await this.studentRepository.find();
      return rs;
    } catch (err) {
      console.log(err);
      return false;
    }
  }

  findOne(id: number) {
    return this.studentRepository.find(
      {
        where: {
          id: id
        }
      }
    )
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    return this.studentRepository.update(id, updateStudentDto);
  }

  remove(id: number) {
    return this.studentRepository.delete({ id: id });
  }


}
