import { PickType } from '@nestjs/swagger';
import { CreateReservationDto } from './create-reservation.dto';

export class CheckAvailabilityDto extends PickType(CreateReservationDto, [
  'resourceId',
  'startTime',
  'endTime',
] as const) {}

// Same as CheckAvailabilityDto, but the resource id comes from the URL
export class AvailabilityQueryDto extends PickType(CreateReservationDto, [
  'startTime',
  'endTime',
] as const) {}
