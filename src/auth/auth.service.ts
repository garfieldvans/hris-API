import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async login(email: string, password: string) {

    const user = await this.prisma.user.findUnique({
      where: { email },
      include:{
        role:true,
        employee:true
      }
    })

    if(!user){
      throw new UnauthorizedException('Invalid credentials')
    }

    const valid = await bcrypt.compare(password, user.password)

    if(!valid){
      throw new UnauthorizedException('Invalid credentials')
    }

    const payload = {
      sub: user.id,
      role: user.role.id,
      employeeId: user.employeeId
    }

    const token = await this.jwtService.signAsync(payload)

    return {
      access_token: token,
      user:{
        id:user.id,
        email:user.email,
        role:user.role,
        employee:user.employee
      }
    }
  }

}