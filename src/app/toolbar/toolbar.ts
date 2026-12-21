import { Component } from '@angular/core';
import { SharedModule } from './../shared/shared-module';
@Component({
  selector: 'app-toolbar',
  imports: [SharedModule],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css',
})
export class Toolbar {}
