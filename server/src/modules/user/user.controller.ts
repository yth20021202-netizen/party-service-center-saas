import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from './user.service';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';

@Controller('users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UserController {
  constructor(private service: UserService) {}

  @Get()
  findAll(@Query() query: any) { return this.service.findAll(query); }

  @Post()
  @Roles('SUPER_ADMIN', 'PLATFORM_STAFF', 'ORG_ADMIN')
  create(@Body() body: any) { return this.service.create(body); }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) { return this.service.update(id, body); }

  @Post(':id/reset-password')
  resetPassword(@Param('id') id: number) { return this.service.resetPassword(id); }

  @Put(':id/status')
  @Roles('SUPER_ADMIN', 'ORG_ADMIN')
  updateStatus(@Param('id') id: number, @Body() body: { status: string }) { return this.service.updateStatus(id, body.status); }

  @Delete(':id')
  @Roles('SUPER_ADMIN')
  remove(@Param('id') id: number) { return this.service.remove(id); }
}
