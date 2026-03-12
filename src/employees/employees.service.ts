import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateEmployeeDto } from './dto/create-employee.dto'
import { UpdateEmployeeDto } from './dto/update-employee.dto'

@Injectable()
export class EmployeesService {

    constructor(private prisma: PrismaService) { }

    private async generateEmployeeId(): Promise<string> {

        const lastEmployee = await this.prisma.employee.findFirst({
            orderBy: { id: 'desc' }
        })

        if (!lastEmployee) {
            return "EMP00001"
        }

        const lastNumber = parseInt(lastEmployee.id.replace("EMP", ""))
        const newNumber = lastNumber + 1

        return `EMP${newNumber.toString().padStart(5, "0")}`
    }

    findAll() {
        return this.prisma.employee.findMany({
            include: {
                department: true,
                position: true
            }
        })
    }

    async findOne(id: string) {

        const employee = await this.prisma.employee.findUnique({
            where: { id },
            include: {
                department: true,
                position: true
            }
        })

        if (!employee) {
            throw new NotFoundException('Employee not found')
        }

        return employee
    }

    async create(data: CreateEmployeeDto) {

        const employeeId = await this.generateEmployeeId()

        return this.prisma.employee.create({
            data: {
                id: employeeId,
                name: data.name,
                email: data.email,
                phone: data.phone,
                status: data.status,
                joinDate: new Date(),
                departmentId: data.departmentId,
                positionId: data.positionId
            },
            include: {
                department: true,
                position: true
            }
        })
    }

    async update(id: string, data: UpdateEmployeeDto) {

        await this.findOne(id)

        return this.prisma.employee.update({
            where: { id },
            data,
            include: {
                department: true,
                position: true
            }
        })
    }

    async remove(id: string) {

        await this.findOne(id)

        return this.prisma.employee.delete({
            where: { id }
        })
    }

}