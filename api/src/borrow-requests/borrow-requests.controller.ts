
import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  // PATRON: SUBMIT A BORROW REQUEST
  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Req() request: { user: { userId: number } },
    @Body() dto: CreateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.create(
      request.user.userId,
      dto,
    );
  }

  // LIBRARIAN: VIEW ALL BORROW REQUESTS
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  // LIBRARIAN: UPDATE BORROW REQUEST STATUS
  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestStatusDto,
  ) {
    return this.borrowRequestsService.updateStatus(id, dto);
  }
}
