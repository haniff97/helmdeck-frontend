import { PrismaService } from '../prisma/prisma.service';
export declare class AppsController {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        deployments: {
            id: string;
            createdAt: Date;
            commitSha: string;
            commitMsg: string | null;
            commitAuthor: string | null;
            status: import(".prisma/client").$Enums.DeployStatus;
            logs: string | null;
            duration: number | null;
            rolledBackTo: string | null;
            appId: string;
        }[];
    } & {
        id: string;
        name: string;
        repo: string;
        branch: string;
        helmChart: string;
        namespace: string;
        createdAt: Date;
    })[]>;
    create(body: {
        name: string;
        repo: string;
        branch?: string;
        helmChart: string;
        namespace?: string;
    }): import(".prisma/client").Prisma.Prisma__AppClient<{
        id: string;
        name: string;
        repo: string;
        branch: string;
        helmChart: string;
        namespace: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
