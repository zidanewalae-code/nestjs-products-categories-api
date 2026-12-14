import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ description: 'The name of the category' })
  name: string;

  @ApiProperty({ description: 'The description of the category' })
  description: string;
}
