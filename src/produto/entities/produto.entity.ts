import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  titulo!: string;

  @Column({ length: 500 })
  descricao!: string;

  @Column('decimal')
  preco!: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.produtos)
  categoria!: Categoria;
}
