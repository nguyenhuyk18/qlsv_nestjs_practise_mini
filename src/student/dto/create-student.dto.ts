import { IsInt, IsNotEmpty } from "class-validator";

export class CreateStudentDto {
    // id: number;

    @IsNotEmpty({ message: 'Vui Lòng Nhập Tên !!' })
    name: string;

    @IsNotEmpty({ message: 'Vui lòng chọn ngày sinh !!' })
    birthday: string;

    @IsNotEmpty({ message: 'Vui lòng nhập tuổi !!' })
    gender: string
}   
