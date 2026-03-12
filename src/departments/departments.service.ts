import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateDepartmentDto } from './dto/create-department.dto'
import { UpdateDepartmentDto } from './dto/update-department.dto' 

@Injectable()
export class DepartmentsService {

  constructor(private prisma: PrismaService) {}

  private generateDepartmentCode(name: string): string {
    const words = name.split(' ')
    const code = words.map(w => w[0].toUpperCase()).join('')
    return `${code}-DEP`
  }

  findAll() {
    return this.prisma.department.findMany({
      include: {
        employees: true
      }
    })
  }

  async findOne(id: string) {

    const department = await this.prisma.department.findUnique({
      where: { id },
      include: {
        employees: true
      }
    })

    if (!department) {
      throw new NotFoundException('Department not found')
    }

    return department
  }

  async create(data: CreateDepartmentDto) {

    const departmentId = this.generateDepartmentCode(data.name)

    return this.prisma.department.create({
      data: {
        id: departmentId,
        name: data.name
      }
    })
  }

  async update(id: string, data: UpdateDepartmentDto) {

    await this.findOne(id)

    return this.prisma.department.update({
      where: { id },
      data
    })
  }

  async remove(id: string) {

    await this.findOne(id)

    return this.prisma.department.delete({
      where: { id }
    })
  }

}