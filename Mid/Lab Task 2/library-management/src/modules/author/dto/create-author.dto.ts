import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAuthorDto {
    @IsNotEmpty({ message: 'Author name is required' })
    @IsString()
    name!: string;

    @IsNotEmpty({ message: 'Bio is required' })
    @IsString()
    bio!: string;
}