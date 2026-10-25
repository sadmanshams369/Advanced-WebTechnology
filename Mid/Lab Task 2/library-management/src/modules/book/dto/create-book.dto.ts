import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateBookDto {
    @IsNotEmpty({ message: 'Book title is required' })
    @IsString()
    title!: string;

    @IsNotEmpty({ message: 'ISBN is required' })
    @IsString()
    isbn!: string;

    @IsNotEmpty({ message: 'Quantity is required' })
    @IsNumber()
    quantity!: number;
}