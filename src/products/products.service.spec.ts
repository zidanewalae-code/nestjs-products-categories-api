import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CategoriesModule } from '../categories/categories.module.js';
import { CategoriesService } from '../categories/categories.service.js';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  let service: ProductsService;
  let categoriesService: CategoriesService;
  let categoryId: number;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [CategoriesModule],
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    categoriesService = module.get<CategoriesService>(CategoriesService);
    categoryId = categoriesService.create({
      name: 'Test category',
      description: 'Category for product tests',
    }).id;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates products and returns them from findAll', () => {
    const product = service.create({
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 49.99,
      categoryId,
    });

    expect(product).toEqual({
      id: 1,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 49.99,
      categoryId,
    });
    expect(service.findAll()).toEqual([product]);
  });

  it('finds a product by id and throws when it does not exist', () => {
    const product = service.create({
      name: 'Mouse',
      description: 'Wireless mouse',
      price: 25,
      categoryId,
    });

    expect(service.findOne(product.id)).toBe(product);
    expect(() => service.findOne(999)).toThrow(NotFoundException);
  });

  it('updates only the supplied fields', () => {
    const product = service.create({
      name: 'Monitor',
      description: 'HD monitor',
      price: 120,
      categoryId,
    });

    expect(service.update(product.id, { price: 99 })).toEqual({
      id: product.id,
      name: 'Monitor',
      description: 'HD monitor',
      price: 99,
      categoryId,
    });
  });

  it('removes a product and throws when it is no longer found', () => {
    const product = service.create({
      name: 'Webcam',
      description: 'USB webcam',
      price: 35,
      categoryId,
    });

    expect(service.remove(product.id)).toBe(product);
    expect(service.findAll()).toEqual([]);
    expect(() => service.findOne(product.id)).toThrow(NotFoundException);
  });

  it('assigns a new id after a product is removed', () => {
    const first = service.create({
      name: 'First',
      description: 'First product',
      price: 10,
      categoryId,
    });
    service.remove(first.id);

    const second = service.create({
      name: 'Second',
      description: 'Second product',
      price: 20,
      categoryId,
    });

    expect(second.id).toBe(2);
  });

  it('rejects creation with an unknown category', () => {
    expect(() =>
      service.create({
        name: 'Unknown category product',
        description: 'Invalid category reference',
        price: 15,
        categoryId: 999,
      }),
    ).toThrow(NotFoundException);
    expect(service.findAll()).toEqual([]);
  });

  it('rejects updating to an unknown category without changing the product', () => {
    const product = service.create({
      name: 'Headphones',
      description: 'Studio headphones',
      price: 80,
      categoryId,
    });

    expect(() => service.update(product.id, { categoryId: 999 })).toThrow(
      NotFoundException,
    );
    expect(service.findOne(product.id).categoryId).toBe(categoryId);
  });

  it('updates to another existing category', () => {
    const product = service.create({
      name: 'Headphones',
      description: 'Studio headphones',
      price: 80,
      categoryId,
    });
    const newCategoryId = categoriesService.create({
      name: 'Audio',
      description: 'Audio devices',
    }).id;

    expect(service.update(product.id, { categoryId: newCategoryId }).categoryId)
      .toBe(newCategoryId);
  });
});
