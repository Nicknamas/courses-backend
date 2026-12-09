import { IsNotEmpty, IsString } from "class-validator"

export class LoginDto {
  @IsString()
  @IsNotEmpty({ message: 'Username must not be empty'})
  username: string

  @IsString()
  @IsNotEmpty({ message: 'Password must not be empty' })
  password: string
}
