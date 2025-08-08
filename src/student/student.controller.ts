import { Controller, Get, Post, Body, Patch, Param, Delete, InternalServerErrorException, Put } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) { }

  @Post('add')
  async createStudent(@Body() createStudentDto: CreateStudentDto) {
    const rs = await this.studentService.create(createStudentDto);
    if (rs) {
      return { message: 'Bạn đã thêm học sinh thành công !!' }
    }
    throw new InternalServerErrorException('Thêm không thành công thử lại sau')
  }

  @Get()
  async findAll() {
    const rs = await this.studentService.findAll();
    if (rs) {
      return rs;
    }
    throw new InternalServerErrorException('In dữ liệu không thành công thử lại sau')
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const rs = await this.studentService.findOne(Number(id));
    if (rs.length) {
      return rs[0];
    }
    return null;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateStudentDto: UpdateStudentDto) {
    return this.studentService.update(Number(id), updateStudentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentService.remove(+id);
  }
}
