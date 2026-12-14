import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Category } from './entities/category.entity.js';

@Injectable()
export class CategoriesService {
  private categories: Category[] = [];
  private nextId = 1;

  create(createCategoryDto: CreateCategoryDto) {
    const category: Category = { id: this.nextId++, ...createCategoryDto };
    this.categories.push(category);
    return category;
  }

  findAll() {
    return this.categories;
  }

  findOne(id: number) {
    const category = this.categories.find((category) => category.id === id);
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return category;
  }

  remove(id: number) {
    const category = this.findOne(id);
    this.categories = this.categories.filter((item) => item.id !== id);
    return category;
  }
}
