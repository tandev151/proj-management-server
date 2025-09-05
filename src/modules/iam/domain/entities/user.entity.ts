import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';

import { Email } from '../value-objects/email.vo';

@Entity({ name: 'users' })
export class User {
  @PrimaryColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    unique: true,
    transformer: {
      from: (email: string): Email => Email.create(email),
      to: (email: Email): string => email.get(),
    },
  })
  email: Email;
}
