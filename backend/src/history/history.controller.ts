import { Controller, Get, Param } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('deployments')
export class HistoryController {
  constructor(private prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.deployment.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: { app: true },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.deployment.findUnique({
      where: { id },
      include: { app: true },
    });
  }
}
