import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SocketService } from '../../services/socket.services';
import { JoinGroupForm } from './join-group-form/join-group-form';
import { SendMessageForm } from './send-message-form/send-message-form';

@Component({
  selector: 'app-message-form',
  imports: [ReactiveFormsModule, JoinGroupForm, SendMessageForm],
  templateUrl: './message-form.html',
  styleUrl: './message-form.scss',
})
export class MessageForm {
  socketService = inject(SocketService);
}
