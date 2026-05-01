import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SysUser } from '../../modules/user/entities/user.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(SysUser)
    private userRepo: Repository<SysUser>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'party-saas-secret-key-2026',
    });
  }

  async validate(payload: any) {
    const user = await this.userRepo.findOne({ where: { id: payload.sub } });
    if (!user) throw new UnauthorizedException('用户不存在');
    if (user.status === 'disabled') throw new UnauthorizedException('账号已停用');
    return {
      id: user.id,
      username: user.username,
      nickname: user.nickname,
      tenantId: user.tenantId,
      roleId: user.roleId,
      roleCode: payload.roleCode,
    };
  }
}
