import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // PATRON: CREATE A SPACE BOOKING
  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    if (endTime <= startTime) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: {
        id: dto.spaceId,
      },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    if (!space.isActive) {
      throw new BadRequestException(
        'This space is currently unavailable',
      );
    }

    // Check for overlapping bookings
    const conflictingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          status: {
            not: BookingStatus.CANCELLED,
          },
          startTime: {
            lt: endTime,
          },
          endTime: {
            gt: startTime,
          },
        },
      });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked during the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        startTime,
        endTime,
      },
      include: {
        space: true,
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

  // LIBRARIAN: VIEW ALL BOOKINGS
  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}