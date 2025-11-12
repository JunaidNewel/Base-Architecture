import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { UserMasterService } from '../usermaster/usermaster.service'; // Updated import
import { RegisterDto } from './dto/register.dto';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly userMasterService: UserMasterService,
    private readonly jwtService: JwtService,
  ) { }

  async validateUser(email: string, pass: string): Promise<any> {
    const users = await this.userMasterService.searchUsers({ email_id: email });
    if (!users || users.length === 0) {
      return null;
    }
    const user = users[0];
    const isMatch = await bcrypt.compare(pass, user.password);
    if (isMatch) {
      // Exclude password before returning
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const fullUser = await this.userMasterService['userRepo'].findOne({
      where: { email_id: user.email_id },
      relations: ['role'],
    });

    if (!fullUser) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      id: fullUser.user_id,
      email: fullUser.email_id,
      first_name: fullUser.first_name,
      user_code: fullUser.user_code,
      role_id: fullUser.role?.id || fullUser.role_id,
      role_name: fullUser.role?.role_name || null,
    };

    // Return token and user info
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: fullUser.user_id,
        email: fullUser.email_id,
        first_name: fullUser.first_name,
        role_id: fullUser.role?.id || fullUser.role_id,
        role_name: fullUser.role?.role_name || null,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    const {
      email,
      password,
      // Add other fields from register DTO as needed
    } = registerDto;
    console.log('Passowrd', password);
    // Check if user exists already
    const existingUsers = await this.userMasterService.searchUsers({
      email_id: email,
    });
    if (existingUsers.length) {
      throw new UnauthorizedException('Email already in use');
    }

    const newUser = {
      email_id: email,
      password,
      is_active: 1, // or use boolean true if applicable
      // add other fields with defaults or from dto
    };

    const createdUser = await this.userMasterService.createUser(newUser);

    // Return user info without password
    const { password: pwd, ...result } = createdUser;

    return {
      message: 'Registration successful',
      user: result,
    };
  }

  async getProfile(userId: number) {
    const user = await this.userMasterService.getUserById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    // Exclude or format fields as needed
    const { password, ...result } = user;
    result['name'] = `${user.first_name} ${user.last_name}`.trim();
    return result;
  }

  async updateProfile(userId: number, updateData: any) {
    // Adapt updateData keys to UserMaster entity keys if needed
    if ('email' in updateData) {
      updateData.email_id = updateData.email;
      delete updateData.email;
    }
    if ('firstName' in updateData) {
      updateData.first_name = updateData.firstName;
      delete updateData.firstName;
    }
    if ('lastName' in updateData) {
      updateData.last_name = updateData.lastName;
      delete updateData.lastName;
    }

    const updatedUser = await this.userMasterService.updateUser(
      userId,
      updateData,
    );
    const { ...result } = updatedUser;
    return result;
  }
}
