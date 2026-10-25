import { Body, Controller, Get, Post } from '@nestjs/common';
import { MemberService } from './member.service';
import { CreateMemberDto } from './dto/create-member.dto';

@Controller('members')
export class MemberController {
    constructor(private readonly memberService: MemberService) { }

    @Post()
    create(@Body() dto: CreateMemberDto) {
        return this.memberService.create(dto);
    }

    @Get()
    findAll() {
        return this.memberService.findAll();
    }
}