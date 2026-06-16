import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ServiceService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@Controller('services')
@ApiBearerAuth()
export class ServicesController {
  constructor(private readonly serviceService: ServiceService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Publicar un nuevo servicio (Autenticado)' })
  create(@Body() createServiceDto: CreateServiceDto, @Req() req: any) {
    return this.serviceService.create(createServiceDto, req.user);
  }
}
