import { IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator"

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
}
