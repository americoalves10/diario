import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";


@Entity()
@Unique(['email'])
export class User{


   @PrimaryGeneratedColumn('uuid') //protege a identidade do usuário na criação
   id: string;


   @Column()
   email: string;


   @Column()
   password: string;


}
