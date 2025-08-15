import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { BadRequestException } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configuração global de validação com mensagens em português
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    // Mensagens de erro personalizadas
    exceptionFactory: (errors) => {
      const formattedErrors = errors.map(error => {
        const constraints = error.constraints;
        if (constraints) {
          // Traduzir mensagens de erro para português
          const translatedConstraints: any = {};
          Object.keys(constraints).forEach(key => {
            translatedConstraints[key] = translateValidationMessage(constraints[key], error.property);
          });
          error.constraints = translatedConstraints;
        }
        return error;
      });
      
      return new BadRequestException({
        message: 'Erro de validação',
        errors: formattedErrors,
        statusCode: 400,
      });
    },
  }));

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📊 GraphQL Playground: http://localhost:${port}/graphql`);
}

// Função para traduzir mensagens de validação
function translateValidationMessage(message: string, fieldName: string): string {
  const translations: { [key: string]: string } = {
    'should not be empty': `O campo ${fieldName} é obrigatório`,
    'must be a string': `O campo ${fieldName} deve ser uma string`,
    'must be an email': `O campo ${fieldName} deve ser um email válido`,
    'must be longer than or equal to': `O campo ${fieldName} deve ter pelo menos`,
    'must be shorter than or equal to': `O campo ${fieldName} deve ter no máximo`,
    'must be a valid UUID': `O campo ${fieldName} deve ser um ID válido`,
    'must be a boolean': `O campo ${fieldName} deve ser verdadeiro ou falso`,
    'must be a valid date': `O campo ${fieldName} deve ser uma data válida`,
    'must be a valid decimal': `O campo ${fieldName} deve ser um valor decimal válido`,
    'must be greater than or equal to': `O campo ${fieldName} deve ser maior ou igual a`,
    'must be less than or equal to': `O campo ${fieldName} deve ser menor ou igual a`,
  };

  // Aplicar tradução se existir
  for (const [key, value] of Object.entries(translations)) {
    if (message.includes(key)) {
      // Extrair números da mensagem original se houver
      const numbers = message.match(/\d+/g);
      if (numbers && numbers.length > 0) {
        return `${value} ${numbers.join(' ')}`;
      }
      return value;
    }
  }

  // Se não encontrar tradução, retornar mensagem original
  return message;
}

bootstrap();
