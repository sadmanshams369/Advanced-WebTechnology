import {
    IsEmail,
    IsIn,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Matches,
    Max,
    Min,
    MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
    @IsNotEmpty({ message: 'fullName is required' })
    @IsString({ message: 'fullName must be a string' })
    @MinLength(3, { message: 'fullName must be at least 3 characters long' })
    fullName!: string;

    @IsNotEmpty({ message: 'email is required' })
    @IsEmail({}, { message: 'email must be a valid email address' })
    email!: string;

    @IsNotEmpty({ message: 'password is required' })
    @Matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        {
            message:
                'password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        },
    )
    password!: string;

    @IsNotEmpty({ message: 'age is required' })
    @Type(() => Number)
    @IsInt({ message: 'age must be an integer' })
    @Min(18, { message: 'age must be at least 18' })
    @Max(60, { message: 'age must not exceed 60' })
    age!: number;

    @IsNotEmpty({ message: 'phone is required' })
    @IsString({ message: 'phone must be a string' })
    @Matches(/^01\d{9}$/, {
        message: 'phone must be exactly 11 digits starting with 01',
    })
    phone!: string;

    @IsNotEmpty({ message: 'accountType is required' })
    @IsIn(['student', 'teacher'], {
        message: 'accountType must be either "student" or "teacher"',
    })
    accountType!: 'student' | 'teacher';

    @IsOptional()
    @IsString({ message: 'address must be a string' })
    @MinLength(10, { message: 'address must be at least 10 characters long' })
    address?: string;
}