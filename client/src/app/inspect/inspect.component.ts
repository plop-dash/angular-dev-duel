import { Component, Input, OnInit } from '@angular/core';
import { UserService } from 'src/user.service';
import UserDto from '../models/userDto';

@Component({
  selector: 'app-inspect',
  templateUrl: './inspect.component.html',
  styleUrls: ['./inspect.component.css'],
  standalone: false
})
export class InspectComponent implements OnInit {

  username: string = ""
  user: UserDto | null = null;
  error: string = "";

  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsername(valueEmitted: string) {
    this.username = valueEmitted;
  }

  onSubmit() {
    this.userService.inspectUser(this.username).then(user => {
      this.user = user ? user : null;
      console.log(this.user);
      this.error = "";
    }).catch(error => {
      this.user = null;
      console.error('Error during inspectUser:', error);
      this.error =  `The error ${error.error.message} occurred while fetching user data. Please ensure the username is valid.`;
    });
  }



}
