import { Controller, Get } from '@nestjs/common';
import { ServiceService } from './services.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Public')
@Controller('public')
export class PublicController {
  constructor(private readonly serviceService: ServiceService) {}

  @Get('services')
  @ApiOperation({ summary: 'Obtener catálogo de servicios' })
  async getPublicServices() {
    const services = await this.serviceService.findAll();
    return services.map((service) => ({
      id: service.id,
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      providerName: service.provider?.name,
    }));
  }
}
