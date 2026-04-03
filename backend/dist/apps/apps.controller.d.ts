import { PrismaService } from '../prisma/prisma.service';
export declare class AppsController {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        deployments: {
            id: string;
            commitSha: string;
            commitMsg: string | null;
            commitAuthor: string | null;
            status: import(".prisma/client").$Enums.DeployStatus;
            logs: string | null;
            duration: number | null;
            rolledBackTo: string | null;
            createdAt: Date;
            appId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        name: string;
        repo: string;
        branch: string;
        helmChart: string;
        imageRepo: string | null;
        namespace: string;
    })[]>;
    create(body: {
        name: string;
        repo: string;
        branch?: string;
        helmChart: string;
        imageRepo?: string;
        namespace?: string;
    }): import(".prisma/client").Prisma.Prisma__AppClient<{
        id: string;
        createdAt: Date;
        name: string;
        repo: string;
        branch: string;
        helmChart: string;
        imageRepo: string | null;
        namespace: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
