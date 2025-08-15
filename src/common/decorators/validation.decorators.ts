import { 
  IsString, 
  IsEmail, 
  MinLength, 
  IsNotEmpty, 
  IsOptional,
  IsBoolean,
  IsUUID,
  IsDateString,
  IsDecimal,
  Min,
  Max
} from 'class-validator';

// Decoradores personalizados com mensagens em português
export const IsStringPT = (message?: string) => 
  IsString({ message: message || 'O campo deve ser uma string' });

export const IsEmailPT = (message?: string) => 
  IsEmail({}, { message: message || 'Digite um email válido' });

export const MinLengthPT = (min: number, message?: string) => 
  MinLength(min, { message: message || `O campo deve ter pelo menos ${min} caracteres` });

export const IsNotEmptyPT = (message?: string) => 
  IsNotEmpty({ message: message || 'Este campo é obrigatório' });

export const IsOptionalPT = () => 
  IsOptional();

export const IsBooleanPT = (message?: string) => 
  IsBoolean({ message: message || 'O campo deve ser verdadeiro ou falso' });

export const IsUUIDPT = (message?: string) => 
  IsUUID('4', { message: message || 'ID inválido' });

export const IsDateStringPT = (message?: string) => 
  IsDateString({}, { message: message || 'Data inválida' });

export const IsDecimalPT = (minDecimalPlaces?: number, maxDecimalPlaces?: number, message?: string) => 
  IsDecimal({ 
    decimal_digits: `${minDecimalPlaces || 0},${maxDecimalPlaces || 2}` 
  }, { 
    message: message || 'Valor decimal inválido' 
  });

export const MinPT = (min: number, message?: string) => 
  Min(min, { message: message || `O valor deve ser maior ou igual a ${min}` });

export const MaxPT = (max: number, message?: string) => 
  Max(max, { message: message || `O valor deve ser menor ou igual a ${max}` });

// Decoradores específicos para campos comuns
export const IsNamePT = () => 
  IsString({ message: 'O nome deve ser uma string' });

export const IsPasswordPT = () => 
  MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' });

export const IsEmailFormatPT = () => 
  IsEmail({}, { message: 'Digite um email válido (exemplo: usuario@email.com)' });

export const IsRequiredFieldPT = (fieldName: string) => 
  IsNotEmpty({ message: `O campo ${fieldName} é obrigatório` });

export const IsMinLengthPT = (min: number, fieldName: string) => 
  MinLength(min, { message: `O campo ${fieldName} deve ter pelo menos ${min} caracteres` });

export const IsMaxLengthPT = (max: number, fieldName: string) => 
  Max(max, { message: `O campo ${fieldName} deve ter no máximo ${max} caracteres` });
