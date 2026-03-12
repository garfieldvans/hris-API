import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreatePositionDto } from './dto/create-position.dto'
import { UpdatePositionDto } from './dto/update-position.dto'

@Injectable()
export class PositionsService {

  constructor(private prisma: PrismaService) {}

  private generatePositionCode(title: string): string {

    const words = title.split(' ')
    const code = words.map(w => w[0].toUpperCase()).join('')

    return `${code}-POS`
  }

  findAll() {
    return this.prisma.position.findMany({
      include: {
        employees: true
      }
    })
  }

  async findOne(id: string) {

    const position = await this.prisma.position.findUnique({
      where: { id },
      include: {
        employees: true
      }
    })

    if (!position) {
      throw new NotFoundException('Position not found')
    }

    return position
  }

  async create(data: CreatePositionDto) {

    const positionId = this.generatePositionCode(data.title)

    return this.prisma.position.create({
      data: {
        id: positionId,
        title: data.title
      }
    })
  }

  async update(id: string, data: UpdatePositionDto) {

    await this.findOne(id)

    return this.prisma.position.update({
      where: { id },
      data
    })
  }

  async remove(id: string) {

    await this.findOne(id)

    return this.prisma.position.delete({
      where: { id }
    })
  }

}