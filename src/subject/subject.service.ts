import { Injectable } from '@nestjs/common';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Subject } from './entities/subject.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SubjectService {
  constructor(
    @InjectRepository(Subject)
    private subjectRepository: Repository<Subject>,
  ) { }

  create(createSubjectDto: CreateSubjectDto) {
    try {
      const rs = this.subjectRepository.insert({
        name: createSubjectDto.name,
        number_of_credit: createSubjectDto.number_of_credit
      });
      return rs;
    } catch (err) {
      console.log(err);
      return false;
    }
  }

  findAll() {
    try {
      const rs = this.subjectRepository.find();
      return rs;
    } catch (err) {
      console.log(err);
      return false;
    }
  }

  findOne(id: number) {
    try {
      const rs = this.subjectRepository.find({ where: { id: id } });
      return rs;
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  update(id: number, updateSubjectDto: UpdateSubjectDto) {
    try {
      const rs = this.subjectRepository.update({ id: id }, updateSubjectDto);
      return rs;
    } catch (err) {
      console.log(err);
      return false;
    }
  }

  remove(id: number) {
    try {
      const rs = this.subjectRepository.delete({ id: id });
      return rs;
    }
    catch (err) {
      return false;
    }
  }
}
