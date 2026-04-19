import { NgFor, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ChartBar {
  month: string;
  value: number;
}

interface Activity {
  icon: string;
  iconClass: string;
  text: string;
  time: string;
}

interface PendingEmployee {
  name: string;
  department: string;
  designation: string;
  appliedOn: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, NgClass, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  chartData: ChartBar[] = [
    { month: 'Nov', value: 195 },
    { month: 'Dec', value: 210 },
    { month: 'Jan', value: 218 },
    { month: 'Feb', value: 225 },
    { month: 'Mar', value: 236 },
    { month: 'Apr', value: 248 },
  ];

  chartMax = 300;

  activities: Activity[] = [
    {
      icon: 'fa-solid fa-user-plus',
      iconClass: 'activity-icon--green',
      text: 'Ravi Kumar added as new employee',
      time: '2 min ago',
    },
    {
      icon: 'fa-solid fa-building',
      iconClass: 'activity-icon--indigo',
      text: 'New department "DevOps" created',
      time: '18 min ago',
    },
    {
      icon: 'fa-solid fa-pen-to-square',
      iconClass: 'activity-icon--sky',
      text: "Priya Sharma's designation updated",
      time: '1 hr ago',
    },
    {
      icon: 'fa-solid fa-circle-check',
      iconClass: 'activity-icon--green',
      text: 'Arjun Mehta approved by admin',
      time: '2 hr ago',
    },
    {
      icon: 'fa-solid fa-trash',
      iconClass: 'activity-icon--red',
      text: 'Designation "Intern II" removed',
      time: '5 hr ago',
    },
    {
      icon: 'fa-solid fa-user-plus',
      iconClass: 'activity-icon--green',
      text: 'Sneha Nair added as new employee',
      time: 'Yesterday',
    },
  ];

  pendingEmployees: PendingEmployee[] = [
    { name: 'Ravi Kumar',   department: 'Engineering', designation: 'Frontend Dev',   appliedOn: '18 Apr 2026' },
    { name: 'Sneha Nair',   department: 'HR',          designation: 'HR Executive',   appliedOn: '17 Apr 2026' },
    { name: 'Aditya Rao',   department: 'Finance',     designation: 'Accountant',     appliedOn: '17 Apr 2026' },
    { name: 'Meena Pillai', department: 'Marketing',   designation: 'Content Writer', appliedOn: '16 Apr 2026' },
    { name: 'Karthik S',    department: 'Engineering', designation: 'Backend Dev',    appliedOn: '15 Apr 2026' },
  ];
}