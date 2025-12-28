import { Component } from '@angular/core';
import { CarrosListComponent } from "../carros-list/carros-list.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CarrosListComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

}
