import { Component, inject, OnInit, signal } from '@angular/core';
import { DesignationModel } from '../../app/models/Department.model';
import { DepartmentModel } from '../../app/models/Department.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Master } from '../../app/services/master';

@Component({
  selector: 'app-designation',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './designation.html',
  styleUrls: ['./designation.css'],
})
export class Designation implements OnInit {

  newDesignationObj: DesignationModel = new DesignationModel();
  masterService = inject(Master);

  designationList = signal<DesignationModel[]>([]);
  departmentList = signal<DepartmentModel[]>([]);
  message = signal<string>('');
  messageType = signal<'success' | 'error'>('success');
  isEditMode: boolean = false;

  ngOnInit(): void {
    this.getAllDesignations();
    this.getAllDepartments();
  }

  showMessage(msg: string, type: 'success' | 'error') {
    this.message.set(msg);
    this.messageType.set(type);
    setTimeout(() => this.message.set(''), 3000);
  }

  // Get department name by ID (for display in table)
  getDepartmentName(departmentId: number): string {
    const dept = this.departmentList().find(d => d.departmentId === departmentId);
    return dept ? dept.departmentName : 'Unknown';
  }

  onSaveDesignation() {
    if (!this.newDesignationObj.designationName || !this.newDesignationObj.designationName.trim()) {
      this.showMessage('Please enter a designation name', 'error');
      return;
    }
    if (!this.newDesignationObj.departmentId || this.newDesignationObj.departmentId === 0) {
      this.showMessage('Please select a department', 'error');
      return;
    }

    if (this.isEditMode) {
      this.masterService.updateDesignation(this.newDesignationObj).subscribe({
        next: (result: any) => {
          this.showMessage('Designation updated successfully!', 'success');
          this.isEditMode = false;
          this.newDesignationObj = new DesignationModel();
          this.getAllDesignations();
        },
        error: (err: any) => {
          this.showMessage(err.error || 'Error updating designation', 'error');
        }
      });
    } else {
      this.masterService.insertDesignation(this.newDesignationObj).subscribe({
        next: (result: any) => {
          this.showMessage('Designation created successfully!', 'success');
          this.newDesignationObj = new DesignationModel();
          this.getAllDesignations();
        },
        error: (err: any) => {
          this.showMessage(err.error || 'Error creating designation', 'error');
        }
      });
    }
  }

  onEdit(data: DesignationModel) {
  this.newDesignationObj = new DesignationModel();
  this.newDesignationObj.designationId   = Number(data.designationId);
  this.newDesignationObj.designationName = data.designationName;
  this.newDesignationObj.departmentId    = Number(data.departmentId);
  this.isEditMode = true;
}

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this designation?')) {
      this.masterService.deleteDesignation(id).subscribe({
        next: (result: any) => {
          this.showMessage('Designation deleted successfully!', 'success');
          this.getAllDesignations();
        },
        error: (err: any) => {
          this.showMessage(err.error || 'Error deleting designation', 'error');
        }
      });
    }
  }

  onReset() {
    this.isEditMode = false;
    this.newDesignationObj = new DesignationModel();
  }

  getAllDesignations() {
    this.masterService.getDesignations().subscribe({
      next: (result: any) => {
        this.designationList.set(result);
      },
      error: (err: any) => {
        this.showMessage('Error fetching designations', 'error');
      }
    });
  }

  getAllDepartments() {
    this.masterService.getDepartments().subscribe({
      next: (result: any) => {
        this.departmentList.set(result);
      },
      error: (err: any) => {
        this.showMessage('Error fetching departments', 'error');
      }
    });
  }
}