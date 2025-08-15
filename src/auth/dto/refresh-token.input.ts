import { InputType, Field } from '@nestjs/graphql';
import { IsRequiredFieldPT } from '../../common/decorators/validation.decorators';

@InputType()
export class RefreshTokenInput {
  @Field({ description: 'Token de refresh para renovar o acesso' })
  @IsRequiredFieldPT('token de refresh')
  refreshToken: string;
}
