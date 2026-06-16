import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'freelancer@hub.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'pollito123' })
  @IsNotEmpty()
  @IsString()
  password!: string;
}
