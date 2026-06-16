import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersSeed implements OnApplicationBootstrap {
  private readonly logger = new Logger(UsersSeed.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.userRepository.count();

    if (count === 0) {
      this.logger.log('Ejecutando seed automático de usuarios...');

      const defaultUser = this.userRepository.create({
        email: 'freelancer@hub.com',
        name: 'Juan Pérez',
        password: 'pollito123',
      });

      await this.userRepository.save(defaultUser);
      this.logger.log(
        '¡Seed completado! Usuario "freelancer@hub.com" creado con éxito.',
      );
    } else {
      this.logger.log('La base de datos ya contiene registros. Seed omitido.');
    }
  }
}
