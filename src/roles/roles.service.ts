import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateRoleDto } from './dto/create-role.dto'
import { UpdateRoleDto } from './dto/update-role.dto'

@Injectable()
export class RolesService {

  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.role.findMany({
      include: {
        users: true
      }
    })
  }

  async findOne(id: string) {

    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        users: true
      }
    })

    if(!role){
      throw new NotFoundException('Role not found')
    }

    return role
  }

  create(data: CreateRoleDto) {

    return this.prisma.role.create({
      data
    })
  }

  async update(id: string, data: UpdateRoleDto) {

    await this.findOne(id)

    return this.prisma.role.update({
      where: { id },
      data
    })
  }

  async remove(id: string) {

    await this.findOne(id)

    return this.prisma.role.delete({
      where: { id }
    })
  }

}