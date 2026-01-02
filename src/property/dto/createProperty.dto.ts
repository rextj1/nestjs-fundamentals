import { IsInt, IsString, Length, } from 'class-validator';

export class CreatePropertyDto {
    @IsString() @Length(2, 10, { message: "Error on length" }) name: string;

    @IsString() @Length(2, 10, { groups: ['create'] }) @Length(1, 10, { groups: ['update'] }) description: string;

    @IsInt() area: number;
}
