import { Injectable } from '@nestjs/common';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Register } from './entities/register.entity';

@Injectable()
export class RegisterService {
  constructor(
    @InjectRepository(Register)
    private registersRepository: Repository<Register>,
  ) { }

  create(createRegisterDto: CreateRegisterDto) {
    try {
      const rs = this.registersRepository.insert({
        score: createRegisterDto.score,
        student: { id: createRegisterDto.studentId }, // cái này là thuộc tính trong entity nối với student nó bắt truyền vào object chỉ cần truyền vào cái id là đc key phải đặt trùng với khóa chính ở entity student 
        subject: { id: createRegisterDto.subjectId } // cái này là thuộc tính trong entity nối với subject nó bắt truyền vào object chỉ cần truyền vào cái id là đc key phải đặt trùng với khóa chính ở entity subject
      });
      return rs;
    } catch (err) {
      return false;
    }

  }

  findAll() {
    try {
      const rs = this.registersRepository.createQueryBuilder('register')
        .innerJoinAndSelect('register.student', 'student')
        .innerJoinAndSelect('register.subject', 'subject')
        .select(
          [
            'register.id',
            'register.score',
            'student.name',
            'subject.name'
          ]
        ).getMany()
      return rs;
    } catch (err) {
      console.log(err);
      return [];
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} register`;
  }

  update(id: number, updateRegisterDto: UpdateRegisterDto) {
    return `This action updates a #${id} register`;
  }

  remove(id: number) {
    return `This action removes a #${id} register`;
  }
}
