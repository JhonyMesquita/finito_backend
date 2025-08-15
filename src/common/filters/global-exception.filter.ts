import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { GraphQLError } from 'graphql';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Erro interno do servidor';
    let errors: any[] = [];
    let errorCode = 'INTERNAL_ERROR';

    // Tratar diferentes tipos de exceção
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as any;
      
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (exceptionResponse && typeof exceptionResponse === 'object') {
        message = exceptionResponse.message || exceptionResponse.error || message;
        errors = exceptionResponse.errors || [];
        errorCode = exceptionResponse.errorCode || this.getErrorCode(status);
      }
    } else if (exception instanceof GraphQLError) {
      status = HttpStatus.BAD_REQUEST;
      message = exception.message;
      errorCode = 'GRAPHQL_ERROR';
      
      if (exception.extensions?.code) {
        errorCode = exception.extensions.code as string;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
      errorCode = 'GENERIC_ERROR';
    }

    // Log do erro
    this.logger.error(
      `Erro ${status}: ${message}`,
      exception instanceof Error ? exception.stack : undefined,
      'GlobalExceptionFilter',
    );

    // Formatar resposta de erro
    const errorResponse = {
      success: false,
      message: this.translateMessage(message),
      errorCode,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      ...(errors.length > 0 && { errors }),
    };

    // Se for GraphQL, retornar erro GraphQL
    if (request.url?.includes('/graphql')) {
      throw new GraphQLError(errorResponse.message, {
        extensions: {
          code: errorResponse.errorCode,
          statusCode: errorResponse.statusCode,
          timestamp: errorResponse.timestamp,
          errors: errorResponse.errors,
        },
      });
    }

    // Se for REST, retornar resposta HTTP
    response.status(status).json(errorResponse);
  }

  private getErrorCode(status: number): string {
    switch (status) {
      case 400:
        return 'BAD_REQUEST';
      case 401:
        return 'UNAUTHORIZED';
      case 403:
        return 'FORBIDDEN';
      case 404:
        return 'NOT_FOUND';
      case 409:
        return 'CONFLICT';
      case 422:
        return 'UNPROCESSABLE_ENTITY';
      case 429:
        return 'TOO_MANY_REQUESTS';
      case 500:
        return 'INTERNAL_SERVER_ERROR';
      default:
        return 'UNKNOWN_ERROR';
    }
  }

  private translateMessage(message: string): string {
    // Traduzir mensagens comuns para português
    const translations: { [key: string]: string } = {
      'User with this email already exists': 'Já existe um usuário com este email',
      'Invalid credentials': 'Credenciais inválidas',
      'User not found': 'Usuário não encontrado',
      'Invalid token': 'Token inválido',
      'Token expired': 'Token expirado',
      'Unauthorized': 'Não autorizado',
      'Forbidden': 'Acesso negado',
      'Not found': 'Não encontrado',
      'Conflict': 'Conflito de dados',
      'Bad request': 'Requisição inválida',
      'Internal server error': 'Erro interno do servidor',
      'Validation failed': 'Falha na validação',
      'Email must be an email': 'Digite um email válido',
      'password must be longer than or equal to 6 characters': 'A senha deve ter pelo menos 6 caracteres',
      'name should not be empty': 'O nome é obrigatório',
      'email should not be empty': 'O email é obrigatório',
      'password should not be empty': 'A senha é obrigatória',
    };

    return translations[message] || message;
  }
}
