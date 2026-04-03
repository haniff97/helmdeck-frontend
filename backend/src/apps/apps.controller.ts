import { Controller, Get, Post, Body } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('apps')
export class AppsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.app.findMany({
      include: {
        deployments: { take: 1, orderBy: { createdAt: 'desc' } },
      },
    });
  }

  @Post()
  create(
    @Body()
    body: {
      name: string;
      repo: string;
      branch?: string;
      helmChart: string;
      imageRepo?: string;
      namespace?: string;
    },
  ) {
    return this.prisma.app.create({ data: body });
  }
}
