import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Postagem } from '../../postagem/entities/postagem.entity';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'tb_usuarios' })
export class Usuario {
  @PrimaryGeneratedColumn()
  @ApiProperty()
  public id: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  @ApiProperty()
  public nome: string;

  @IsEmail()
  @IsNotEmpty()
  @Column({ length: 100, nullable: false, unique: true })
  @ApiProperty()
  public usuario: string;

  @MinLength(8)
  @IsNotEmpty()
  @Column({ length: 255, nullable: false })
  @ApiProperty()
  public senha: string;

  @Column({ length: 5000, nullable: true })
  @ApiProperty()
  public foto: string;

  @ApiProperty()
  @OneToMany(() => Postagem, (postagem) => postagem.usuario, {
    cascade: true,
  })
  public postagem: Postagem[];
}
