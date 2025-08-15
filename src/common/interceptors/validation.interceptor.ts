import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ValidationError } from 'class-validator';

@Injectable()
export class ValidationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError(error => {
        if (error instanceof BadRequestException) {
          const response = error.getResponse() as any;
          
          // Se for um erro de validação
          if (response.message && Array.isArray(response.message)) {
            const formattedErrors = this.formatValidationErrors(response.message);
            return throwError(() => new BadRequestException({
              message: 'Erro de validação',
              errors: formattedErrors,
              statusCode: 400,
            }));
          }
        }
        
        return throwError(() => error);
      }),
    );
  }

  private formatValidationErrors(errors: ValidationError[]): any[] {
    const formattedErrors: any[] = [];

    errors.forEach(error => {
      if (error.constraints) {
        Object.values(error.constraints).forEach(constraint => {
          formattedErrors.push({
            field: error.property,
            message: constraint,
            value: error.value,
          });
        });
      }

      // Recursivamente processar erros aninhados
      if (error.children && error.children.length > 0) {
        const nestedErrors = this.formatValidationErrors(error.children);
        formattedErrors.push(...nestedErrors);
      }
    });

    return formattedErrors;
  }
}
