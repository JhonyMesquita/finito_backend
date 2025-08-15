import { InputType, Field } from '@nestjs/graphql';
import { 
  IsNamePT, 
  IsEmailFormatPT, 
  IsPasswordPT, 
  IsRequiredFieldPT 
} from '../../common/decorators/validation.decorators';

@InputType()
export class CreateUserInput {
  @Field({ description: 'Nome completo do usuário' })
  @IsRequiredFieldPT('nome')
  @IsNamePT()
  name: string;

  @Field({ description: 'Email único do usuário' })
  @IsRequiredFieldPT('email')
  @IsEmailFormatPT()
  email: string;

  @Field({ description: 'Senha com pelo menos 6 caracteres' })
  @IsRequiredFieldPT('senha')
  @IsPasswordPT()
  password: string;
}
