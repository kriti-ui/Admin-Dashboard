import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  cards= [
{title: "Total Balance", value: "1,20,000"},
{title: "Monthly Spend", value: "40,000"},
{title: "Savings", value: "80,000"}
  ]

}
