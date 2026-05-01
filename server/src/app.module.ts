import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { UserModule } from './modules/user/user.module';
import { RoleModule } from './modules/role/role.module';
import { CourseModule } from './modules/course/course.module';
import { ProductModule } from './modules/product/product.module';
import { OrderModule } from './modules/order/order.module';
import { VenueModule } from './modules/venue/venue.module';
import { VerificationModule } from './modules/verification/verification.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { PartyModule } from './modules/party/party.module';

@Module({
  imports: [
    // 环境变量
    ConfigModule.forRoot({ isGlobal: true }),

    // 数据库连接
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'root',
      database: process.env.DB_DATABASE || 'party_saas',
      entities: [__dirname + '/modules/**/entities/*.entity{.ts,.js}'],
      synchronize: true, // 开发环境自动同步表结构，生产环境关闭
      logging: false,
    }),

    // 业务模块
    AuthModule,
    TenantModule,
    UserModule,
    RoleModule,
    CourseModule,
    ProductModule,
    OrderModule,
    VenueModule,
    VerificationModule,
    DashboardModule,
    PartyModule,
  ],
})
export class AppModule {}
