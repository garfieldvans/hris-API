import { IsEmail, IsOptional, IsString } from 'class-validator'

export class CreateEmployeeDto {

  @IsString()
  name: string

  @IsEmail()
  email: string

  @IsOptional()
  @IsString()
  phone?: string

  @IsString()
  status: string

  @IsOptional()
  @IsString()
  departmentId?: string

  @IsOptional()
  @IsString()
  positionId?: string
}