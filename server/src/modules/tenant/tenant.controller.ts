import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TenantService } from './tenant.service';
import { Roles } from '../../common/guards/roles.guard';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('tenants')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TenantController {
  constructor(private service: TenantService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @Roles('SUPER_ADMIN', 'PLATFORM_STAFF')
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Put(':id')
  @Roles('SUPER_ADMIN', 'PLATFORM_STAFF')
  update(@Param('id') id: number, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Put(':id/status')
  @Roles('SUPER_ADMIN')
  updateStatus(@Param('id') id: number, @Body() body: { status: string }) {
    return this.service.updateStatus(id, body.status);
  }

  @Delete(':id')
  @Roles('SUPER_ADMIN')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
