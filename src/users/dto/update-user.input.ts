import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateUserInput } from './create-user.input';
import { IsUUIDPT, IsRequiredFieldPT } from '../../common/decorators/validation.decorators';

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {
  @Field({ description: 'ID único do usuário (UUID)' })
  @IsRequiredFieldPT('ID')
  @IsUUIDPT()
  id: string;
}
