import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { VerificationService } from './verification.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('verifications')
@UseGuards(AuthGuard('jwt'))
export class VerificationController {
  constructor(private service: VerificationService) {}
  @Get() findAll(@Query() query: any) { return this.service.findAll(query); }
  @Post('verify') verify(@Body() body: { qrCode: string }, @CurrentUser() user: any) {
    return this.service.verify(body.qrCode, user.id, user.nickname);
  }
}
