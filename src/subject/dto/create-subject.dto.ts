import { IsInt, IsNotEmpty } from "class-validator";

export class CreateSubjectDto {
    // id: number;

    @IsNotEmpty({ message: 'Vui lòng nhập tên môn học !!!' })
    name: string;

    @IsInt({ message: 'Vui lòng nhập số nguyên !!!' })
    number_of_credit: number;


}
