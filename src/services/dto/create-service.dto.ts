import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  @IsNotEmpty()
  @IsString()
  title!: string;

  @ApiProperty({ example: 'Diseño' })
  @IsNotEmpty()
  @IsString()
  category!: string;

  @ApiProperty({ example: 'Incluye 3 propuestas y manual de marca' })
  @IsNotEmpty()
  @IsString()
  description!: string;

  @ApiProperty({ example: 150.0 })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price!: number;
}
