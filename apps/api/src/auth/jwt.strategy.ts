import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserMasterService } from 'src/usermaster/usermaster.service';
import { RoleMasterService } from 'src/rolemaster/rolemaster.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private usersService: UserMasterService,
    private configService: ConfigService,
    private roleService: RoleMasterService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        configService.get('JWT_SECRET') ||
        'your-super-secret-key-that-should-be-in-env',
    });
  }

  async validate(payload: any) {
    try {
      const user = await this.usersService.findOne(payload.id);

      if (!user) {
        throw new UnauthorizedException('User no longer exists');
      }

      const role = await this.roleService.findRoleById(payload.id);

      console.log('JWT Strategy - Token validated successfully:', {
        userId: payload.id,
        email: payload.email,
        first_name: payload.first_name,
        role_id: role.id,
        role_name: role.role_name, // 👈 log this too
        timestamp: new Date().toISOString(),
      });

      return {
        userId: payload.id,
        email: payload.email,
        first_name: payload.first_name,
        role_id: role.id,
        role_name: role.role_name, // 👈 return it here
      };
    } catch (error) {
      console.error('JWT Strategy - Token validation failed:', error);
      throw new UnauthorizedException('Invalid token');
    }
  }
}
