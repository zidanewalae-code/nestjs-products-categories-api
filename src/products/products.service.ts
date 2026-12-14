import { Injectable, NotFoundException } from '@nestjs/common';
import { CategoriesService } from '../categories/categories.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Product } from './entities/product.entity.js';

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private nextId = 1;

  constructor(private readonly categoriesService: CategoriesService) {}

  create(createProductDto: CreateProductDto) {
    this.categoriesService.findOne(createProductDto.categoryId);
    const product: Product = { id: this.nextId++, ...createProductDto };
    this.products.push(product);
    return product;
  }

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    const product = this.products.find((product) => product.id === id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    const product = this.findOne(id);
    if (updateProductDto.categoryId !== undefined) {
      this.categoriesService.findOne(updateProductDto.categoryId);
    }
    Object.assign(product, updateProductDto);
    return product;
  }

  remove(id: number) {
    const product = this.findOne(id);
    this.products = this.products.filter((item) => item.id !== id);
    return product;
  }
}
