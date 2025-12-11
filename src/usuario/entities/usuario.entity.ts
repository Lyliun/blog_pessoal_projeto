import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Postagem } from '../../postagem/entities/postagem.entity';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

@Entity({ name: 'tb_usuarios' })
export class Usuario {
  @PrimaryGeneratedColumn()
  public id: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  public nome: string;

  @IsEmail()
  @IsNotEmpty()
  @Column({ length: 100, nullable: false, unique: true })
  public usuario: string;

  @MinLength(8)
  @IsNotEmpty()
  @Column({ length: 255, nullable: false })
  public senha: string;

  @Column({ length: 5000, nullable: true })
  public foto: string;

  @OneToMany(() => Postagem, (postagem) => postagem.usuario, {
    cascade: true,
  })
  public postagem: Postagem[];
}
