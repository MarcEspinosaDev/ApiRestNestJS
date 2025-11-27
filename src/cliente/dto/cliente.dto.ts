import { IsString, IsInt, IsEmail, IsNotEmpty } from "class-validator";

export class ClienteDto {
    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsString()
    @IsNotEmpty()
    apellidos: string;

    @IsInt()
    @IsNotEmpty()
    edad: number;

    @IsEmail()
    @IsNotEmpty()
    mail: string;

    @IsString()
    @IsNotEmpty()
    telefono: string;

    @IsString()
    descripcion: string;
}
