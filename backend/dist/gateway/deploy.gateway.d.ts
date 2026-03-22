import { Server } from 'socket.io';
export declare class DeployGateway {
    server: Server;
    emit(event: string, data: any): void;
}
