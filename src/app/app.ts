import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button } from '@/components/button/button';
import { Icon } from '@/components/icon/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Button, Icon],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
