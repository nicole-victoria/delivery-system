import { Injectable, NotFoundException } from '@nestjs/common';
import { MenuItem } from './entities/menu.entity';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';

@Injectable()
export class MenuService {
  private menu: MenuItem[] = [];
  private idCounter = 1;

  findAll(): MenuItem[] {
    return this.menu;
  }

  findOne(id: number): MenuItem{
    const item = this.menu.find(item => item.id === Number(id));
    if (!item) throw new NotFoundException(`Item com ID ${id} não encontrado`);
    return item;
  }

  create(createMenuDto: CreateMenuItemDto): MenuItem {
    const newItem: MenuItem = { id: this.idCounter++, ...createMenuDto };
    this.menu.push(newItem);
    return newItem;
  }

  update(id: number, updateMenuDto: UpdateMenuItemDto): MenuItem {
    const item = this.findOne(id);
    if (!item) throw new NotFoundException(`Item com ID ${id} não encontrado`);
    Object.assign(item, updateMenuDto);
    return item;
  }

  remove(id: number): void {
    this.menu = this.menu.filter(item => item.id !== id);
  }
}
