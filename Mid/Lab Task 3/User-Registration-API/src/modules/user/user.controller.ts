import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UserController {
    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    register(@Body() createUserDto: CreateUserDto) {
        return {
            message: 'User registered successfully',
            user: {
                name: createUserDto.fullName,
                email: createUserDto.email,
                age: createUserDto.age,
                accountType: createUserDto.accountType,
                ...(createUserDto.address && { address: createUserDto.address }),
            },
        };
    }
}