import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProductService } from './product.service';

@Controller('products')
@UseGuards(AuthGuard('jwt'))
export class ProductController {
  constructor(private service: ProductService) {}
  @Get() findAll(@Query() query: any) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param('id') id: number) { return this.service.findOne(id); }
  @Post() create(@Body() body: any) { return this.service.create(body); }
  @Put(':id') update(@Param('id') id: number, @Body() body: any) { return this.service.update(id, body); }
  @Put(':id/status') toggleStatus(@Param('id') id: number, @Body() body: { status: string }) { return this.service.toggleStatus(id, body.status); }
  @Delete(':id') remove(@Param('id') id: number) { return this.service.remove(id); }
}
