import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../order/entities/order.entity';
import { Tenant } from '../tenant/entities/tenant.entity';
import { SysUser } from '../user/entities/user.entity';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Tenant, SysUser])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
