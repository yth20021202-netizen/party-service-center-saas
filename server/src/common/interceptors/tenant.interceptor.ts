import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';

/**
 * 租户数据隔离拦截器
 * 自动为 biz_ 表的查询注入 tenant_id 条件
 * 超级管理员（tenantId === null）除外
 */
@Injectable()
export class TenantInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // 超级管理员不注入 tenant_id
    if (user && user.tenantId && user.roleCode !== 'SUPER_ADMIN') {
      // GET 请求：注入查询参数
      if (request.method === 'GET') {
        request.query.tenantId = user.tenantId;
      }
      // POST/PUT 请求：注入 body
      if (['POST', 'PUT', 'PATCH'].includes(request.method) && request.body) {
        request.body.tenantId = user.tenantId;
      }
    }

    return next.handle();
  }
}
