import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SocketService } from '../../../services/socket.services';

@Component({
  selector: 'app-join-group-form',
  imports: [ReactiveFormsModule],
  templateUrl: './join-group-form.html',
  styleUrl: './join-group-form.scss',
})
export class JoinGroupForm {

  private socketService = inject(SocketService);

  joinGroupForm = new FormGroup({
    roomName : new FormControl(''),
  })

  joinGroup() {
    const roomControl = this.joinGroupForm.controls.roomName;
    const roomName = roomControl.value;

    console.log(`Joining Room : ${roomName}`);
    roomControl.reset('');

    const data = {
      roomName : roomName
    }

    this.socketService.socket.emit("join-room", data);
    
  }
}
