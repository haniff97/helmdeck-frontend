import { PrismaService } from '../prisma/prisma.service';
export declare class HistoryController {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        app: {
            id: string;
            name: string;
            repo: string;
            branch: string;
            helmChart: string;
            namespace: string;
            createdAt: Date;
        };
    } & {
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
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__DeploymentClient<({
        app: {
            id: string;
            name: string;
            repo: string;
            branch: string;
            helmChart: string;
            namespace: string;
            createdAt: Date;
        };
    } & {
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
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
}
