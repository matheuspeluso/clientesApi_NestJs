import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNumber, IsString, Length, Matches } from "class-validator";

export class ClientesputDto {

    @ApiProperty({type: Number, description: "ID do cliente"})
    @IsNumber({}, {message: "O campo 'id' deve ser um número."})
    id: number;

    @ApiProperty({type: String, description: "Nome do cliente"})
    @Length(3, 100, {message: "O campo 'nome' deve ter entre 3 e 100 caracteres."})
    @IsString({message: "O campo 'nome' deve ser uma string."})
    @Matches(/^[A-Za-zÀ-Üà-ü\s]+$/, { message: "O campo 'nome'deve conter apenas letras e espaços." })
    nome: string;

    @ApiProperty({type: String, description: "E-mail do cliente"})
    @IsEmail({}, {message: "O campo 'email' deve ser um endereço de e-mail válido."})
    @IsString({message: "O campo 'email' deve ser uma string."})
    email: string;

}