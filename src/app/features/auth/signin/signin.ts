import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [MatFormField, MatLabel, MatInput, MatButton, RouterLink],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class Signin {}
