import { Component, inject, OnInit, signal, Signal } from '@angular/core';
import { DepartmentModel } from '../../app/models/Department.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Master } from '../../app/services/master';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './department.html',
  styleUrls: ['./department.css'],
})
export class Department implements OnInit {

  newDeptObj: DepartmentModel = new DepartmentModel();
  masterService = inject(Master);
  deptList= signal<DepartmentModel[]>([]);
  message = signal<string>('');
  messageType = signal<'success' | 'error'>('success');

  ngOnInit(): void {
    this.getAllDepartments();
  }

  showMessage(msg: string, type: 'success' | 'error') {
  this.message.set(msg);
  this.messageType.set(type);
  setTimeout(() => this.message.set(''), 3000);
  }

  onSaveDept() {
    if (this.newDeptObj.departmentName && this.newDeptObj.departmentName.trim()) {
      this.masterService.insertDepartment(this.newDeptObj).subscribe({
        next: (result: any) => {
          this.showMessage('Department created successfully!', 'success');
          this.newDeptObj = new DepartmentModel();
          this.getAllDepartments();
        },
        error: (err: any) => {
          console.error('Error creating department:', err);
          this.showMessage('Error creating department', 'error');
        }
      });
    } else {
      this.showMessage('Please enter a department name', 'error' );
    }
  }

  onUpdateDept() {
    if (this.newDeptObj.departmentName && this.newDeptObj.departmentName.trim()) {
      this.masterService.updateDepartment(this.newDeptObj).subscribe({
        next: (result: any) => {
          this.showMessage('Department updated successfully!', 'success');
          this.newDeptObj = new DepartmentModel();
          this.getAllDepartments();
        },
        error: (err: any) => {
          console.error('Error updating department:', err);
          this.showMessage('Error updating department', 'error');
        }
      });
    } else {
      this.showMessage('Please enter a department name', 'error' );
    }
  }

  onDelete(id: number) {
  if (confirm('Are you sure you want to delete this department?')) {
    this.masterService.deleteDepartment(id).subscribe({
      next: (result: any) => {
        this.showMessage('Department deleted successfully!', 'success');
        this.getAllDepartments();
      },
      error: (err: any) => {
        this.showMessage(err.error, 'error');
      }
    });
  }
}

  onDDept() {
    if (this.newDeptObj.departmentName && this.newDeptObj.departmentName.trim()) {
      this.masterService.updateDepartment(this.newDeptObj).subscribe({
        next: (result: any) => {
          this.showMessage('Department updated successfully!', 'success');
          this.newDeptObj = new DepartmentModel();
          this.getAllDepartments();
        },
        error: (err: any) => {
          console.error('Error updating department:', err);
          this.showMessage('Error updating department', 'error');
        }
      });
    } else {
      this.showMessage('Please enter a department name', 'error' );
    }
  }

  onEdit(data: DepartmentModel) {
    const strData = JSON.stringify(data);
    const parsedData = JSON.parse(strData);
    this.newDeptObj = parsedData;
  }

  onReset() {
    this.newDeptObj = new DepartmentModel();
  }

  getAllDepartments() {
    this.masterService.getDepartments().subscribe({
        next:(result:any)=>{
          console.log('Departments fetched from API:', result);
          this.deptList.set(result);
          console.log('deptList updated:', this.deptList());
        },
        error: (err: any) => {
          console.error('Error fetching departments:', err);
        }
    })
  }
}
