import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiceService } from './services.service';
import { ServicesController } from './services.controller';
import { PublicController } from './public.controller';
import { Service } from './service.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Service])],
  providers: [ServiceService],
  controllers: [ServicesController, PublicController], // Ambos controladores aquí
})
export class ServicesModule {}
