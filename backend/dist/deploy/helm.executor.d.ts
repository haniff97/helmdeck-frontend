export declare class HelmExecutor {
    private readonly logger;
    upgrade(opts: {
        release: string;
        chart: string;
        namespace: string;
        repo: string;
        commitSha: string;
        set?: Record<string, string>;
    }): Promise<{
        stdout: string;
        duration: number;
    }>;
    rollback(release: string, namespace: string): Promise<string>;
}
