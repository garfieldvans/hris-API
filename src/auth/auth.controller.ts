import { Body, Get, Controller, Post, UseGuards, Request } from '@nestjs/common'
import { AuthService } from './auth.service'
import { LoginDto } from './dto/login.dto'
import { JwtAuthGuard } from './guards/jwt.guard'

@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() dto:LoginDto){
    return this.authService.login(dto.email,dto.password)
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(@Request() req:any){
    return req.user
  }

}