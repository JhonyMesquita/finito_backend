import { InputType, Field } from '@nestjs/graphql';
import { 
  IsEmailFormatPT, 
  IsRequiredFieldPT 
} from '../../common/decorators/validation.decorators';

@InputType()
export class LoginInput {
  @Field({ description: 'Email do usuário' })
  @IsRequiredFieldPT('email')
  @IsEmailFormatPT()
  email: string;

  @Field({ description: 'Senha do usuário' })
  @IsRequiredFieldPT('senha')
  password: string;
}
