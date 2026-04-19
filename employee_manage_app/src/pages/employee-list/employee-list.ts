import { Component, inject, OnInit, signal } from '@angular/core';
import { IEmployeeListModel } from '../../app/models/Employee.Model';
import { EmployeeService } from '../../app/services/employee-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-employee-list',
  imports: [CommonModule,FormsModule,RouterLink,RouterModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})


export class EmployeeList implements OnInit {

  employeeList = signal<IEmployeeListModel[]>([]);
  empService = inject(EmployeeService);
  router = inject(Router);
  // ✅ Correct
successMessage = signal<string>('');
errorMessage = signal<string>('');

  ngOnInit(): void {
    this.getAllEmployees();
  }

  getAllEmployees() {
    this.empService.getAllEmployees().subscribe({   // ← object syntax
      next: (res: IEmployeeListModel[]) => {
        this.employeeList.set(res);
      },
      error: (err: any) => {
        console.error('Error fetching employees:', err);
      }
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.empService.deleteEmpById(id).subscribe({
        next: () => {
          this.showMessage('Employee deleted successfully!', 'success');
          this.getAllEmployees();
        },
        error: (err: any) => {
          console.error('Delete error:', err);
          this.showMessage(err?.error?.message || 'Error deleting employee', 'error');
        }
      });
    }
  }

  
  showMessage(message: string, type: 'success' | 'error') {
    if (type === 'success') {
      this.successMessage.set(message);
      this.errorMessage.set('');
    } else {
      this.errorMessage.set(message);
      this.successMessage.set('');
    }
    // Auto-clear after 3 seconds
    setTimeout(() => {
      this.successMessage.set('');
      this.errorMessage.set('');
    }, 3000);
  }
}
