import { IsString, IsNumber, IsNotEmpty} from 'class-validator';

export class CreateMenuItemDto{
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    category: string;

    @IsNumber()
    price:number
}