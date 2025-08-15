import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserInput: CreateUserInput): Promise<User> {
    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserInput.email },
    });

    if (existingUser) {
      throw new ConflictException({
        message: 'Já existe um usuário com este email',
        errorCode: 'EMAIL_ALREADY_EXISTS',
        statusCode: 409,
        details: {
          field: 'email',
          value: createUserInput.email,
          suggestion: 'Use um email diferente ou faça login com este email',
        },
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(createUserInput.password, 10);

    // Create user
    const user = await this.prisma.user.create({
      data: {
        name: createUserInput.name,
        email: createUserInput.email,
        passwordHash: hashedPassword,
      },
    });

    // Return user without password
    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  async findAll(): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      where: { deletedAt: null },
    });
    
    // Mapear usuários para remover passwordHash e converter null para undefined
    return users.map(user => {
      const { passwordHash, ...userWithoutPassword } = user;
      return {
        ...userWithoutPassword,
        lastLogin: user.lastLogin || undefined,
        deletedAt: user.deletedAt || undefined,
      } as User;
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
    });

    if (!user) {
      throw new NotFoundException({
        message: 'Usuário não encontrado',
        errorCode: 'USER_NOT_FOUND',
        statusCode: 404,
        details: {
          field: 'id',
          value: id,
          suggestion: 'Verifique se o ID está correto ou se o usuário foi removido',
        },
      });
    }

    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException({
        message: 'Usuário não encontrado',
        errorCode: 'USER_NOT_FOUND',
        statusCode: 404,
        details: {
          field: 'email',
          value: email,
          suggestion: 'Verifique se o email está correto ou crie uma nova conta',
        },
      });
    }

    return user;
  }

  async update(id: string, updateUserInput: UpdateUserInput): Promise<User> {
    // Check if user exists
    const existingUser = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
    });

    if (!existingUser) {
      throw new NotFoundException({
        message: 'Usuário não encontrado',
        errorCode: 'USER_NOT_FOUND',
        statusCode: 404,
        details: {
          field: 'id',
          value: id,
          suggestion: 'Verifique se o ID está correto ou se o usuário foi removido',
        },
      });
    }

    // Check if email is being updated and if it's already taken
    if (updateUserInput.email && updateUserInput.email !== existingUser.email) {
      const emailExists = await this.prisma.user.findUnique({
        where: { email: updateUserInput.email },
      });

      if (emailExists) {
        throw new ConflictException({
          message: 'Já existe um usuário com este email',
          errorCode: 'EMAIL_ALREADY_EXISTS',
          statusCode: 409,
          details: {
            field: 'email',
            value: updateUserInput.email,
            suggestion: 'Use um email diferente',
          },
        });
      }
    }

    // Update user
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: updateUserInput,
    });

    const { passwordHash, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword as User;
  }

  async remove(id: string): Promise<User> {
    // Check if user exists
    const existingUser = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
    });

    if (!existingUser) {
      throw new NotFoundException({
        message: 'Usuário não encontrado',
        errorCode: 'USER_NOT_FOUND',
        statusCode: 404,
        details: {
          field: 'id',
          value: id,
          suggestion: 'Verifique se o ID está correto ou se o usuário já foi removido',
        },
      });
    }

    // Soft delete
    const deletedUser = await this.prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    const { passwordHash, ...userWithoutPassword } = deletedUser;
    return userWithoutPassword as User;
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: { lastLogin: new Date() },
    });
  }
}
