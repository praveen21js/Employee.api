import { Component, inject, OnInit, ChangeDetectorRef, signal } from '@angular/core';
import { EmployeeModel } from '../../app/models/Employee.Model';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../app/services/employee-service';
import { DesignationListModel } from '../../app/models/Department.model';
import { Master } from '../../app/services/master';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css'],
})
export class EmployeeForm implements OnInit {

  newEmployeeObj: EmployeeModel = new EmployeeModel();
  emService = inject(EmployeeService);
  masterService = inject(Master);
  activeroute = inject(ActivatedRoute);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  designationList: DesignationListModel[] = [];
  isEditMode = false;
  message = signal<string>('');
  messageType = signal<'success' | 'error'>('success');

  constructor() {
    this.activeroute.params.subscribe(params => {
      const id = params['id'];
      if (id && id != '0') {
        this.isEditMode = true;
        this.getEmployeeById(+id);
      } else {
        this.isEditMode = false;
        this.newEmployeeObj = new EmployeeModel();
      }
    });
  }

  ngOnInit(): void {
    this.masterService.getDesignations().subscribe({
      next: (result: any) => {
        console.log('RAW result:', JSON.stringify(result));
        this.designationList = result;
        this.cdr.detectChanges();
        console.log('designationList:', this.designationList);
      },
      error: (err: any) => {
        console.error('Failed to load designations:', err);
      }
    });
  }

  getEmployeeById(id: number) {
    this.emService.getEmpById(id).subscribe({
      next: (result) => {
        this.newEmployeeObj = result;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Failed to fetch employee:', err);
        this.showMessage('Failed to load employee details', 'error');
      }
    });
  }

  showMessage(msg: string, type: 'success' | 'error') {
    this.message.set(msg);
    this.messageType.set(type);
    setTimeout(() => this.message.set(''), 3000);
  }

  onSaveEmployee() {
    if (this.isEditMode) {
      this.emService.updateEmployee(this.newEmployeeObj.employeeId, this.newEmployeeObj).subscribe({
        next: () => {
          this.showMessage('Employee updated successfully!', 'success');
          setTimeout(() => this.router.navigate(['/employees']), 1500);
        },
        error: (err: any) => {
          console.error('Error updating employee:', err);
          this.showMessage('Failed to update employee. Please try again.', 'error');
        }
      });
    } else {
      this.emService.saveEmployee(this.newEmployeeObj).subscribe({
        next: () => {
          this.showMessage('Employee saved successfully!', 'success');
          this.onReset();
        },
        error: (err: any) => {
          console.error('Error saving employee:', err);
          this.showMessage('Failed to save employee. Please try again.', 'error');
        }
      });
    }
  }

  onEdit(emp: EmployeeModel) {
    this.isEditMode = true;
    this.newEmployeeObj = { ...emp };
  }

  onDelete(id: number) {
    console.log('Delete employee with id', id);
  }

  onReset() {
    this.newEmployeeObj = new EmployeeModel();
    this.isEditMode = false;
    this.message.set('');
  }

  getDesignationName(id: number): string {
    const found = this.designationList.find(d => d.designationId === id);
    return found ? found.designationName : '—';
  }
}