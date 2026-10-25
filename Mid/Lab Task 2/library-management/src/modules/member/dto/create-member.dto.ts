import { IsNotEmpty, IsString } from 'class-validator';

export class CreateMemberDto {
    @IsNotEmpty({ message: 'Full name is required' })
    @IsString()
    fullName!: string;

    @IsNotEmpty({ message: 'Email is required' })
    @IsString()
    email!: string;

    @IsNotEmpty({ message: 'Phone is required' })
    @IsString()
    phone!: string;
}