import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { OrderService } from './order.service';

@Controller('orders')
@UseGuards(AuthGuard('jwt'))
export class OrderController {
  constructor(private service: OrderService) {}
  @Get() findAll(@Query() query: any) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param('id') id: number) { return this.service.findOne(id); }
  @Post() create(@Body() body: any) { return this.service.create(body); }
  @Post(':id/refund') refund(@Param('id') id: number) { return this.service.refund(id); }
  @Post(':id/cancel') cancel(@Param('id') id: number) { return this.service.cancel(id); }
  @Post(':id/verify-qr') verifyQr(@Param('id') id: number) { return this.service.generateVerifyQr(id); }
}
