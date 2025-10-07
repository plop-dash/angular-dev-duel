import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/user.service';
import UserDto from '../models/userDto';

@Component({
  selector: 'app-duel',
  templateUrl: './duel.component.html',
  styleUrls: ['./duel.component.css'],
  standalone: false
})
export class DuelComponent implements OnInit {
  usernameOne: string = ""
  usernameTwo: string = ""

  userOne: UserDto | null = null;
  userTwo: UserDto | null = null;
  error: string = "";
  winner: number = 0;
  constructor(private userService: UserService) { }

  ngOnInit(): void {
  }

  receiveUsernameOne(valueEmitted: string) {
    this.usernameOne = valueEmitted;
  }

  receiveUsernameTwo(valueEmitted: string) {
    this.usernameTwo = valueEmitted;
  }

  onSubmit() {
    this.userService.duelUsers(this.usernameOne, this.usernameTwo).then((users: any) => {
      this.userOne = users[0] ? users[0] : null;
      this.userTwo = users[1] ? users[1] : null;
      console.log(this.userOne, this.userTwo);
      this.error = "";
      if (this.userOne && this.userTwo) {
        if ((this.userOne["total-stars"] ?? 0) > (this.userTwo["total-stars"] ?? 0)) {
          this.winner = 1;
        } else {
          this.winner = 2;
      }
    }
    }).catch(error => {
      this.userOne = null;
      this.userTwo = null;
      console.error('Error during duelUsers:', error);
      this.error =  `The error ${error.error.message} occurred while fetching user data. Please ensure both usernames are valid.`;
    })
  }
}
