import { Component, Input, OnInit } from '@angular/core';
import UserDto from 'src/app/models/userDto';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css'],
  standalone: false
})
export class ResultsComponent implements OnInit {

  @Input() user: UserDto | null = null;

  constructor() { }

  ngOnInit(): void {
  }

}
