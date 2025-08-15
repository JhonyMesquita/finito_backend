import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { PrismaService } from '../common/prisma/prisma.service';
import { LoginInput } from './dto/login.input';
import { RefreshTokenInput } from './dto/refresh-token.input';
import { AuthResponse, AuthUser } from './entities/auth.entity';
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async login(loginInput: LoginInput): Promise<AuthResponse> {
    try {
      const user = await this.usersService.findByEmail(loginInput.email);
      
      // Check if user is active
      if (!user.active) {
        throw new UnauthorizedException({
          message: 'Conta desativada',
          errorCode: 'ACCOUNT_DISABLED',
          statusCode: 401,
          details: {
            field: 'email',
            value: loginInput.email,
            suggestion: 'Entre em contato com o suporte para reativar sua conta',
          },
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(loginInput.password, user.passwordHash);
      if (!isPasswordValid) {
        throw new UnauthorizedException({
          message: 'Senha incorreta',
          errorCode: 'INVALID_PASSWORD',
          statusCode: 401,
          details: {
            field: 'password',
            suggestion: 'Verifique sua senha e tente novamente',
          },
        });
      }

      // Update last login
      await this.usersService.updateLastLogin(user.id);
      
      // Generate tokens
      const accessToken = this.generateAccessToken(user);
      const refreshToken = await this.generateRefreshToken(user.id);

      return {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          active: user.active,
        },
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      
      // Se for NotFoundException do UsersService, transformar em UnauthorizedException
      if (error.message?.includes('Usuário não encontrado')) {
        throw new UnauthorizedException({
          message: 'Email ou senha incorretos',
          errorCode: 'INVALID_CREDENTIALS',
          statusCode: 401,
          details: {
            field: 'credentials',
            suggestion: 'Verifique seu email e senha e tente novamente',
          },
        });
      }
      
      throw error;
    }
  }

  async refreshToken(refreshTokenInput: RefreshTokenInput): Promise<AuthResponse> {
    // Find token in database
    const token = await this.prisma.token.findUnique({
      where: { refreshToken: refreshTokenInput.refreshToken },
      include: { user: true },
    });

    if (!token) {
      throw new UnauthorizedException({
        message: 'Token de refresh inválido',
        errorCode: 'INVALID_REFRESH_TOKEN',
        statusCode: 401,
        details: {
          field: 'refreshToken',
          suggestion: 'Faça login novamente para obter um novo token',
        },
      });
    }

    // Check if token is expired
    if (token.expiresAt < new Date()) {
      // Remove expired token
      await this.prisma.token.delete({
        where: { id: token.id },
      });

      throw new UnauthorizedException({
        message: 'Token de refresh expirado',
        errorCode: 'REFRESH_TOKEN_EXPIRED',
        statusCode: 401,
        details: {
          field: 'refreshToken',
          suggestion: 'Faça login novamente para obter um novo token',
        },
      });
    }

    // Check if user is still active
    if (!token.user.active) {
      throw new UnauthorizedException({
        message: 'Conta desativada',
        errorCode: 'ACCOUNT_DISABLED',
        statusCode: 401,
        details: {
          field: 'account',
          suggestion: 'Entre em contato com o suporte para reativar sua conta',
        },
      });
    }

    // Generate new tokens
    const accessToken = this.generateAccessToken(token.user);
    const newRefreshToken = await this.generateRefreshToken(token.user.id);

    // Remove old token
    await this.prisma.token.delete({
      where: { id: token.id },
    });

    return {
      accessToken,
      refreshToken: newRefreshToken,
      user: {
        id: token.user.id,
        name: token.user.name,
        email: token.user.email,
        active: token.user.active,
      },
    };
  }

  async logout(refreshToken: string): Promise<boolean> {
    try {
      await this.prisma.token.delete({
        where: { refreshToken },
      });
      return true;
    } catch (error) {
      // Token não encontrado, mas consideramos logout bem-sucedido
      return true;
    }
  }

  private generateAccessToken(user: any): string {
    const payload = {
      sub: user.id,
      email: user.email,
      name: user.name,
    };
    return this.jwtService.sign(payload);
  }

  private async generateRefreshToken(userId: string): Promise<string> {
    const refreshToken = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await this.prisma.token.create({
      data: {
        userId,
        refreshToken,
        expiresAt,
        deviceInfo: 'Web App',
      },
    });
    return refreshToken;
  }

  async validateToken(token: string): Promise<any> {
    try {
      const payload = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });
      return payload;
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException({
          message: 'Token expirado',
          errorCode: 'TOKEN_EXPIRED',
          statusCode: 401,
          details: {
            field: 'token',
            suggestion: 'Use o refresh token para obter um novo token de acesso',
          },
        });
      }
      
      throw new UnauthorizedException({
        message: 'Token inválido',
        errorCode: 'INVALID_TOKEN',
        statusCode: 401,
        details: {
          field: 'token',
          suggestion: 'Faça login novamente para obter um novo token',
        },
      });
    }
  }
}
