import { Body, Controller, Get, ParseUUIDPipe, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto.js';
import { Enrollment } from './enrollments.model.js';
import { EnrollmentsService } from './enrollments.service.js';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post()
  @ApiCreatedResponse({ type: Enrollment })
  create(@Body() dto: CreateEnrollmentDto) {
    return this.enrollmentsService.create(dto)
  }

  @Get()
  @ApiOkResponse({ type: [Enrollment] })
  @ApiQuery({ name: 'userId', required: false, type: String })
  findAll(@Query('userId', new ParseUUIDPipe({ optional: true })) userId?: string) {
    return this.enrollmentsService.findAll(userId)
  }
}
