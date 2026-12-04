
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';
import { calculateFine } from './fine-calculator';
import { BorrowStatus } from '@prisma/client';

const LOAN_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 50;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  // PATRON: CREATE A BORROW REQUEST
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + LOAN_PERIOD_DAYS);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate,
      },
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // LIBRARIAN: VIEW ALL BORROW REQUESTS
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        requestedAt: 'desc',
      },
    });
  }

  // LIBRARIAN: UPDATE REQUEST STATUS
  async updateStatus(
    id: number,
    dto: UpdateBorrowRequestStatusDto,
  ) {
    const borrowRequest =
      await this.prisma.borrowRequest.findUnique({
        where: { id },
      });

    if (!borrowRequest) {
      throw new NotFoundException('Borrow request not found');
    }

    if (borrowRequest.status === BorrowStatus.RETURNED) {
      throw new BadRequestException(
        'This book has already been returned',
      );
    }

    const updateData: {
      status: BorrowStatus;
      returnDate?: Date;
      fineAmount?: number;
    } = {
      status: dto.status,
    };

    if (dto.status === BorrowStatus.RETURNED) {
      const returnDate = new Date();

      updateData.returnDate = returnDate;
      updateData.fineAmount = calculateFine(
        borrowRequest.dueDate,
        returnDate,
        FINE_RATE_PER_DAY,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: updateData,
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }
}
