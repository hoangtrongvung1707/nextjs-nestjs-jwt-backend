import { IsNotEmpty } from "class-validator";
import { IsEmail } from "class-validator";

export class CreateUserDto {
        @IsNotEmpty({message: "name không được để trống"})
        name: string;

        @IsNotEmpty()
        @IsEmail()
        email: string;

        @IsNotEmpty({message: "name không được để trống"})
        password: string;

        @IsNotEmpty({message: "name không được để trống"})
        phone: string;
        address: string;
        image: string;
}
