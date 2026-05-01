import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CourseService } from './course.service';
import { RolesGuard, Roles } from '../../common/guards/roles.guard';

@Controller('courses')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class CourseController {
  constructor(private service: CourseService) {}

  @Get() findAll(@Query() query: any) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param('id') id: number) { return this.service.findOne(id); }
  @Post() create(@Body() body: any) { return this.service.create(body); }
  @Put(':id') update(@Param('id') id: number, @Body() body: any) { return this.service.update(id, body); }
  @Delete(':id') remove(@Param('id') id: number) { return this.service.remove(id); }
  @Post(':id/publish') publish(@Param('id') id: number) { return this.service.publish(id); }
  @Post(':id/distribute') distribute(@Param('id') id: number, @Body() body: { tenantIds: number[] }) { return this.service.distribute(id, body.tenantIds); }
  @Post(':id/online') online(@Param('id') id: number) { return this.service.online(id); }
}
