import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SocketService } from './services/socket.services';
import { MessageForm } from './components/message-form/message-form';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [ MessageForm, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('chatApp');

  private socket = inject(SocketService);
}
