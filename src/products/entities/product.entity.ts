import { ApiProperty } from '@nestjs/swagger';

export class Product {
  @ApiProperty({ description: 'The unique identifier of the product' })
  id: number;

  @ApiProperty({ description: 'The name of the product' })
  name: string;

  @ApiProperty({ description: 'The description of the product' })
  description: string;

  @ApiProperty({ description: 'The price of the product' })
  price: number;

  @ApiProperty({ description: 'The ID of the product category' })
  categoryId: number;
}
