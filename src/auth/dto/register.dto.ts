import { ApiProperty } from '@nestjs/swagger'
import { IsIn, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator'
import { Role } from '../../common/enums/role.enums.js'

const registrationRoles = [Role.USER, Role.AUTHOR] as const

export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: 'Username must not be empty'})
  username: string

  @IsString()
  @MinLength(6, { message: 'Password must be longer than 6 characters' })
  password: string

  @IsString()
  @IsNotEmpty({ message: 'FirstName must not be empty' })
  firstName: string

  @IsString()
  @IsNotEmpty({ message: 'LastName must not be empty' })
  lastName: string

  @IsOptional()
  @IsString()
  patronymic?: string;

  @ApiProperty({ enum: [...registrationRoles] })
  @IsIn(registrationRoles)
  role: (typeof registrationRoles)[number]
}
