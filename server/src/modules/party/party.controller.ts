import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PartyService } from './party.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('party')
@UseGuards(AuthGuard('jwt'))
export class PartyController {
  constructor(private service: PartyService) {}

  @Get('activities') findAll(@Query() query: any) { return this.service.findAllActivities(query); }
  @Get('activities/:id') findOne(@Param('id') id: number) { return this.service.findOneActivity(id); }
  @Post('activities') create(@Body() body: any) { return this.service.createActivity(body); }
  @Put('activities/:id') update(@Param('id') id: number, @Body() body: any) { return this.service.updateActivity(id, body); }
  @Delete('activities/:id') remove(@Param('id') id: number) { return this.service.removeActivity(id); }
  @Post('activities/:id/checkin') checkIn(@Param('id') id: number, @CurrentUser() user: any) {
    return this.service.checkIn(id, user.id, user.nickname);
  }
  @Get('time-bank') timeBank(@Query() query: any) { return this.service.getTimeBankRecords(query); }
}
