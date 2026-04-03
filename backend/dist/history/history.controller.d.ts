import { PrismaService } from '../prisma/prisma.service';
export declare class HistoryController {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        app: {
            id: string;
            createdAt: Date;
            name: string;
            repo: string;
            branch: string;
            helmChart: string;
            imageRepo: string | null;
            namespace: string;
        };
    } & {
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
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__DeploymentClient<({
        app: {
            id: string;
            createdAt: Date;
            name: string;
            repo: string;
            branch: string;
            helmChart: string;
            imageRepo: string | null;
            namespace: string;
        };
    } & {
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
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
}
