import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Member } from './entities/member.entity';
import { CreateMemberDto } from './dto/create-member.dto';

@Injectable()
export class MemberService {
    constructor(
        @InjectRepository(Member)
        private readonly memberRepo: Repository<Member>,
    ) { }

    create(dto: CreateMemberDto): Promise<Member> {
        const member = this.memberRepo.create(dto);
        return this.memberRepo.save(member);
    }

    findAll(): Promise<Member[]> {
        return this.memberRepo.find();
    }
}