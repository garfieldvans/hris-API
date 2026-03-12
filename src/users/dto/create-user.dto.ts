import { IsEmail, IsString } from 'class-validator'

export class CreateUserDto {

  @IsEmail()
  email: string

  @IsString()
  password: string

  @IsString()
  employeeId: string

  @IsString()
  roleId: string

}