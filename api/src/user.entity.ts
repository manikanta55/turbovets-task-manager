import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Organization } from './organizations.entity';

export enum Role {
  ORG_ADMIN = 'ORG_ADMIN',
  MANAGER = 'MANAGER',
  MEMBER = 'MEMBER',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  passwordHash: string;

  @Column({ type: 'text', default: Role.MEMBER })
  role: Role;

  @ManyToOne(() => Organization, (org) => org.users, { eager: true })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;
}
