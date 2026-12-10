import { PartialType } from '@nestjs/swagger';
import { CreateCohortDto } from './create-cohort.dto.js';

export class UpdateCohortDto extends PartialType(CreateCohortDto, { skipNullProperties: false }) {}
