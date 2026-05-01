import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { SysUser } from '../user/entities/user.entity';
import { SysRole } from '../role/entities/role.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(SysUser) private userRepo: Repository<SysUser>,
    @InjectRepository(SysRole) private roleRepo: Repository<SysRole>,
    private jwtService: JwtService,
  ) {}

  async login(username: string, password: string) {
    const user = await this.userRepo.findOne({ where: { username } });
    if (!user) throw new UnauthorizedException('用户名或密码错误');
    if (user.status === 'disabled') throw new UnauthorizedException('账号已停用');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('用户名或密码错误');

    const role = await this.roleRepo.findOne({ where: { id: user.roleId } });
    const roleCode = role?.code || '';

    const payload = { sub: user.id, username: user.username, roleCode, tenantId: user.tenantId };
    const token = this.jwtService.sign(payload);

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        nickname: user.nickname,
        avatar: user.avatar,
        phone: user.phone,
        email: user.email,
        tenantId: user.tenantId,
        roleId: user.roleId,
        roleName: user.roleName,
        roleCode,
        status: user.status,
        createdAt: user.createdAt,
      },
    };
  }

  async getUserInfo(userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('用户不存在');
    const role = await this.roleRepo.findOne({ where: { id: user.roleId } });
    return {
      id: user.id,
      username: user.username,
      nickname: user.nickname,
      avatar: user.avatar,
      phone: user.phone,
      email: user.email,
      tenantId: user.tenantId,
      roleId: user.roleId,
      roleName: user.roleName,
      roleCode: role?.code || '',
      permissions: role?.permissions || [],
      status: user.status,
      createdAt: user.createdAt,
    };
  }

  /** 初始化超级管理员（首次启动时调用） */
  async initSuperAdmin() {
    const exists = await this.userRepo.findOne({ where: { username: 'admin' } });
    if (!exists) {
      const hashedPwd = await bcrypt.hash('admin123', 10);
      const admin = this.userRepo.create({
        username: 'admin',
        password: hashedPwd,
        nickname: '超级管理员',
        roleId: 1,
        roleName: '超级管理员',
        status: 'active',
      });
      await this.userRepo.save(admin);
      console.log('✅ 超级管理员已创建: admin / admin123');
    }
  }
}
