import { CreateMenuItemDto } from "./create-menu-item.dto";
import { PartialType } from '@nestjs/mapped-types';

export class UpdateMenuItemDto extends PartialType(CreateMenuItemDto){
    
}