import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RoleService } from './role.service';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';

@Controller('roles')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class RoleController {
  constructor(private service: RoleService) {}

  @Get()
  findAll(@Query('tenantId') tenantId: number) { return this.service.findAll(tenantId); }

  @Post()
  @Roles('SUPER_ADMIN')
  create(@Body() body: any) { return this.service.create(body); }

  @Put(':id')
  @Roles('SUPER_ADMIN')
  update(@Param('id') id: number, @Body() body: any) { return this.service.update(id, body); }

  @Delete(':id')
  @Roles('SUPER_ADMIN')
  remove(@Param('id') id: number) { return this.service.remove(id); }
}
