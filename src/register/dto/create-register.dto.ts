import { IsInt, IsNotEmpty, IsNumber } from "class-validator";

export class CreateRegisterDto {
    // id: number;

    @IsNumber({}, { message: 'Mã học sinh phải là số nguyên' })
    @IsNotEmpty({ message: 'Bắt buộc nhập điểm !!!' })
    score: number;

    @IsNumber({}, { message: 'Mã học sinh phải là số nguyên' })
    @IsNotEmpty({ message: 'Bắt buộc nhập điểm !!!' })
    studentId: number;

    @IsNumber({}, { message: 'Mã môn học phải là số nguyên' })
    @IsNotEmpty({ message: 'Bắt buộc nhập điểm !!!' })
    subjectId: number;
}
