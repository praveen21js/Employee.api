import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DepartmentModel, DesignationListModel, DesignationModel } from '../models/Department.model';
import { Designation } from '../../pages/designation/designation';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Master {
  
  apiurl = "https://localhost:7266/api";
  http = inject(HttpClient);
  
  getDepartments() {
    return this.http.get(this.apiurl + "/DepartmentMaster/GetAllDepartments");
  }

  insertDepartment(dept: any) {
    return this.http.post(this.apiurl + "/DepartmentMaster/AddDepartment", dept);
  }

  updateDepartment(dept: DepartmentModel) {
    return this.http.put(this.apiurl + "/DepartmentMaster/UpdateDepartment", dept);
  }

  deleteDepartment(id: number) {
    return this.http.delete(this.apiurl + "/DepartmentMaster/DeleteDepartment/" + id);
  }

  getDesignations() {
    return this.http.get(this.apiurl + "/DesignationMaster");
  }

  insertDesignation(designation: DesignationModel) {
    return this.http.post(this.apiurl + "/DesignationMaster", designation);
  }

  updateDesignation(designation: DesignationModel) {
    return this.http.put(this.apiurl + "/DesignationMaster/" + designation.designationId, designation);
  }

  deleteDesignation(id: number) {
    return this.http.delete(this.apiurl + "/DesignationMaster/" + id);
  }
}
