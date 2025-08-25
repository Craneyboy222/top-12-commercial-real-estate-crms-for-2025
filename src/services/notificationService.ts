import { Server } from 'socket.io';

export class NotificationService {
  private io: Server;

  constructor(server: any) {
    this.io = new Server(server);
    this.initializeSocket();
  }

  private initializeSocket() {
    this.io.on('connection', (socket) => {
      console.log('User connected:', socket.id);

      socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
      });
    });
  }

  sendNotification(userId: string, message: string) {
    this.io.to(userId).emit('notification', message);
  }
}
