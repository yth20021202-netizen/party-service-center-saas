import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

/** 需要的角色列表 */
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => (target: any, key?: string, descriptor?: any) => {
  if (descriptor) {
    Reflect.defineMetadata(ROLES_KEY, roles, descriptor.value);
    return descriptor;
  }
  Reflect.defineMetadata(ROLES_KEY, roles, target);
  return target;
};

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) return true;

    const { user } = context.switchToHttp().getRequest();
    if (!user) throw new ForbiddenException('未登录');

    // 超级管理员放行
    if (user.roleCode === 'SUPER_ADMIN') return true;

    const hasRole = requiredRoles.includes(user.roleCode);
    if (!hasRole) throw new ForbiddenException('无权限访问');
    return true;
  }
}
