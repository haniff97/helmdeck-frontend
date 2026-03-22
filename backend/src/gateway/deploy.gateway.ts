import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Injectable } from '@nestjs/common';

@WebSocketGateway({ cors: { origin: '*' } })
@Injectable()
export class DeployGateway {
  @WebSocketServer()
  server: Server;

  emit(event: string, data: any) {
    this.server?.emit(event, data);
  }
}
