import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Request,
  HttpException,
  HttpStatus,
  Query,
  Patch,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { JwtAuthGuard } from './jwt-auth.guard';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { UAParser } from 'ua-parser-js';
import { AuditService } from 'src/auditLog/audit.service';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private auditService: AuditService,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 201,
    description: 'User successfully registered',
    schema: {
      example: {
        message: 'Registration successful',
        user: {
          id: 1,
          email: 'user@example.com',
          roles: ['user'],
        },
        access_token: 'jwt_token',
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async register(@Body() registerDto: RegisterDto, @Request() req: any) {
    const user_id = 0;
    const user_type = 'guest';
    const data_desc = req.body || {};
    const event_type = req.method;
    const ip = req.ip || 'Unknown IP';
    const parser = new UAParser(
      req.headers['user-agent'] || 'Unknown User Agent',
    );
    const os = parser.getOS().name || 'Unknown OS';
    const deviceType = parser.getDevice().type || 'pc';

    try {
      const result = await this.authService.register(registerDto);

      await this.auditService.create(
        event_type,
        'Registration successful',
        0,
        data_desc,
        ip,
        'User registration',
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      return {
        ...result,
        message: 'Registration successful',
      };
    } catch (error) {
      await this.auditService.create(
        event_type,
        'Registration failed',
        0,
        data_desc,
        ip,
        error.message,
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      if (error.message === 'Email already exists') {
        throw new HttpException(
          { status: HttpStatus.CONFLICT, message: 'Email already exists' },
          HttpStatus.CONFLICT,
        );
      }
      throw new HttpException(
        {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Registration failed',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiOperation({ summary: 'Login with email and password' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'User successfully logged in',
    schema: {
      example: {
        message: 'Login successful',
        user: {
          id: 1,
          email: 'user@example.com',
          roles: ['user'],
        },
        access_token: 'jwt_token',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Request() req) {
    const user_id = req.user.user_id || 0;
    const user_name = (req.user.roles && req.user.roles[0]) || 'guest';
    const data_desc = req.body || {};
    const event_type = req.method || 'UNKNOWN';
    const ip_address = req.ip;
    const parser = new UAParser(req.headers['user-agent']);
    const os = parser.getOS().name || 'Unknown OS';
    const deviceType = parser.getDevice().type || 'pc';

    try {
      console.log(req)
      const result = await this.authService.login(req.user);

      await this.auditService.create(
        event_type,
        'Login successful',
        0,
        data_desc,
        ip_address,
        'User login',
        user_name,
        user_name,
        user_id,
        deviceType,
      );

      return {
        ...result,
        message: 'Login successful',
      };
    } catch (error) {
      await this.auditService.create(
        event_type,
        'Login failed',
        0,
        data_desc,
        ip_address,
        error.message,
        user_name,
        user_name,
        user_id,
        deviceType,
      );

      throw new HttpException(
        { status: HttpStatus.UNAUTHORIZED, message: 'Invalid credentials' },
        HttpStatus.UNAUTHORIZED,
      );
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get user profile' })
  @ApiResponse({
    status: 200,
    description: 'User profile retrieved successfully',
    schema: {
      example: {
        message: 'Profile retrieved successfully',
        user: {
          id: 1,
          email: 'user@example.com',
          name: 'John Doe',
          bio: 'Software engineer',
          avatarUrl: 'https://example.com/avatar.jpg',
          roles: ['user'],
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  getProfile(@Request() req) {
    const user = {
      id: req.user.user_id,
      email: req.user.email_id,
      name: `${req.user.first_name || ''} ${req.user.last_name || ''}`.trim(),
      bio: req.user.bio || '',
      avatarUrl: req.user.avatarUrl || '',
      roles: req.user.roles || [],
    };
    const user_id = req.user.user_id || 0;
    const user_type = (req.user.roles && req.user.roles[0]) || 'guest';
    const data_desc = req.body || {};
    const event_type = req.method || 'UNKNOWN';
    const ip = req.ip;
    const parser = new UAParser(
      req.headers['user-agent'] || 'Unknown User Agent',
    );
    const os = parser.getOS().name || 'Unknown OS';
    const deviceType = parser.getDevice().type || 'pc';

    // Optionally add audit log here if desired
    // await this.auditService.create(event_type, 'Profile retrieved', user_id, data_desc, ip, 'User profile fetched', user_type, user_type, user_id, deviceType);

    return {
      message: 'Profile retrieved successfully',
      user,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('validate')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Validate JWT token' })
  @ApiResponse({ status: 200, description: 'Token is valid' })
  @ApiResponse({ status: 401, description: 'Invalid or expired token' })
  async validateToken(@Request() req) {
    const user_id = req.user.user_id || 0;
    const user_type = (req.user.roles && req.user.roles[0]) || 'guest';
    const data_desc = req.body || {};
    const event_type = req.method || 'UNKNOWN';
    const ip = req.ip;
    const parser = new UAParser(
      req.headers['user-agent'] || 'Unknown User Agent',
    );
    const os = parser.getOS().name || 'Unknown OS';
    const deviceType = parser.getDevice().type || 'pc';

    // Optionally add audit log here
    // await this.auditService.create(event_type, 'Token validated', user_id, data_desc, ip, 'JWT token validated', user_type, user_type, user_id, deviceType);

    return {
      valid: true,
      user: req.user,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiBody({ type: UpdateProfileDto })
  @ApiResponse({
    status: 200,
    description: 'Profile updated successfully',
    schema: {
      example: {
        message: 'Profile updated successfully',
        user: {
          id: 1,
          email: 'user@example.com',
          name: 'John Doe',
          bio: 'Software engineer',
          avatarUrl: 'https://example.com/avatar.jpg',
          roles: ['user'],
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateProfile(
    @Request() req,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    const user_id = req.user.user_id || 0;
    const user_type = (req.user.roles && req.user.roles[0]) || 'guest';
    const data_desc = req.body || {};
    const event_type = req.method || 'UNKNOWN';
    const ip = req.ip;
    const parser = new UAParser(
      req.headers['user-agent'] || 'Unknown User Agent',
    );
    const os = parser.getOS().name || 'Unknown OS';
    const deviceType = parser.getDevice().type || 'pc';

    try {
      const result = await this.authService.updateProfile(
        user_id,
        updateProfileDto,
      );
      // Optionally add audit log here
      // await this.auditService.create(event_type, 'Profile updated', user_id, data_desc, ip, `Profile updated successfully`, user_type, user_type, user_id, deviceType);

      return {
        message: 'Profile updated successfully',
        user: result,
      };
    } catch (error) {
      // Optionally add audit log here
      // await this.auditService.create(event_type, 'Profile update failed', user_id, data_desc, ip, error.message, user_type, user_type, user_id, deviceType);

      throw new HttpException(
        {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Failed to update profile',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }


  @Post('logout')
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  async logout(@Request() req) {
    const user_id = req.user?.user_id || 0;
    const user_type = req.user?.roles?.[0] || 'guest';
    const data_desc = req.body || {};
    const event_type = req.method || 'UNKNOWN';
    const ip = req.ip;
    const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
    const os = parser.getOS().name || 'Unknown OS';
    const deviceType = parser.getDevice().type || 'pc';

    try {
      await this.auditService.create(
        event_type,
        'Logout success',
        0,
        data_desc,
        ip,
        'User logged out',
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      return { message: 'Logout successful' };
    } catch (error) {
      await this.auditService.create(
        event_type,
        'Logout failed',
        0,
        data_desc,
        ip,
        error.message,
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      throw new HttpException(
        { status: HttpStatus.INTERNAL_SERVER_ERROR, message: 'Logout failed' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
