import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
// import { RentalRequest } from '../rentals/rental-request.entity';
// import { Machine } from '../machines/machine.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('increment')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  name!: string;

  @Column()
  password!: string;
}
