import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Verification } from './entities/verification.entity';
import { Order } from '../order/entities/order.entity';
import { VerificationService } from './verification.service';
import { VerificationController } from './verification.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Verification, Order])],
  controllers: [VerificationController],
  providers: [VerificationService],
})
export class VerificationModule {}
