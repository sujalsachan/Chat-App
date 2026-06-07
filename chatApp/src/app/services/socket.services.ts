import { HttpClient } from '@angular/common/http';
import { inject, OnDestroy, Service, signal, Signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Service()
export class SocketService implements OnDestroy {
    
    private http = inject(HttpClient);
    private readonly BACKEND_URL = 'http://localhost:3000';
    socket!: Socket;
    socketID = signal('');
    mssgDisplay = signal('No message here');
    mssgList = signal<string[]>(['']);
    
    constructor() {
        console.log("Constructor SocketService");
        this.socket = io(this.BACKEND_URL);
        this.socket.on('connect', () => {
            console.log("Socket Connected : ", this.socket.connected, this.socket.id);
            this.socketID.set(this.socket.id ?? '');
        });

        this.socket.on("message-all", (data) => {
            console.log(data)
            this.mssgList.update((currentTodo) => [...currentTodo, data.mssg])
        })

        this.socket.on("message-room", (data) => {
            this.mssgList.update((currentTodo) => [...currentTodo, data.mssg])
        })

        this.socket.on('join-room', (data) => {
            console.log("Socket Service : Join Room Listener :", JSON.stringify(data));
        })
    }

    ngOnDestroy(): void {
        this.socket.disconnect();
    }
}
