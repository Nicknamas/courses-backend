import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../common/enums/role.enums.js';

export class UserDto {
  @ApiProperty({ format: 'uuid' })
  id: string

  @ApiProperty()
  username: string

  @ApiProperty()
  firstName: string

  @ApiProperty()
  lastName: string

  @ApiProperty({ enum: Role })
  role: Role
}
