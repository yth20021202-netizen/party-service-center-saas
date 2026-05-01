import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
@UseGuards(AuthGuard('jwt'))
export class DashboardController {
  constructor(private service: DashboardService) {}
  @Get('stats') getStats() { return this.service.getStats(); }
  @Get('tenant/:id') getTenantStats(@Param('id') id: number) { return this.service.getStats(id); }
}
