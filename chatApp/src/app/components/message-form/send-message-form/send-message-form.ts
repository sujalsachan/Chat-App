import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SocketService } from '../../../services/socket.services';

@Component({
  selector: 'app-send-message-form',
  imports: [ReactiveFormsModule],
  templateUrl: './send-message-form.html',
  styleUrl: './send-message-form.scss',
})
export class SendMessageForm {

  socketService = inject(SocketService);
  
  messageForm = new FormGroup({
    message : new FormControl(''),
    roomID : new FormControl(''),
  })
  

  onSubmit() {
    const messg = this.messageForm.controls.message;
    const roomID = this.messageForm.controls.roomID;
    
    const data = {
      from:this.socketService.socketID(),
      to:roomID.value,
      mssg:messg.value 
    };
    
    if(roomID.value !=='') { 
      this.socketService.socket.emit("message-room",data);
    }else {
      data.to = 'all';
      this.socketService.socket.emit("message-all",data);
    }
    
    messg.reset('');
    roomID.reset('');

    console.log("Sending message : ", data);

    console.log("Submit Finished.")
  }
}
