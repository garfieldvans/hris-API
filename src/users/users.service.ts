import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'
import * as bcrypt from 'bcrypt'

@Injectable()
export class UsersService {

    constructor(private prisma: PrismaService) { }

    private randomString(length: number): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
        let result = ''

        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length))
        }

        return result
    }

    private async generateUserId(name: string): Promise<string> {

        const clean = name.replace(/\s/g, '').toUpperCase()
        const first = clean.slice(0, 3)

        let generatedUserId = ''
        let exists = true

        while (exists) {

            const random = this.randomString(4)

            generatedUserId = `${first}${random}`

            const user = await this.prisma.user.findUnique({
                where: { id: generatedUserId }
            })

            if (!user) {
                exists = false
            }

        }

        return generatedUserId
    }

    async findAll() {
        return this.prisma.user.findMany({
            include: {
                employee: true
            }
        })
    }

    async findOne(id: string) {

        const user = await this.prisma.user.findUnique({
            where: { id },
            include: {
                employee: true
            }
        })

        if (!user) {
            throw new NotFoundException('User not found')
        }

        return user
    }

    async create(data: CreateUserDto) {

        const employee = await this.prisma.employee.findUnique({
            where: { id: data.employeeId }
        })

        if (!employee) {
            throw new NotFoundException('Employee not found')
        }

        const userId = await this.generateUserId(employee.name)

        const hashedPassword = await bcrypt.hash(data.password, 10)

        return this.prisma.user.create({
            data: {
                id: userId,
                email: data.email,
                password: hashedPassword,
                roleId: data.roleId,
                employeeId: data.employeeId
            },
            include: {
                employee: true,
                role: true
            }
        })
    }

    async update(id: string, data: UpdateUserDto) {

        await this.findOne(id)

        let password = data.password

        if (password) {
            password = await bcrypt.hash(password, 10)
        }

        return this.prisma.user.update({
            where: { id },
            data: {
                email: data.email,
                password: password,
                roleId: data.roleId
            },
            include: {
                employee: true
            }
        })
    }

    async remove(id: string) {

        await this.findOne(id)

        return this.prisma.user.delete({
            where: { id }
        })
    }

}