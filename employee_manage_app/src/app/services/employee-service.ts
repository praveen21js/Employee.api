import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EmployeeModel, IEmployeeListModel } from '../models/Employee.Model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  deleteEmployee(id: number) {
    throw new Error('Method not implemented.');
  }
  getEmployeeById(id: number) {
    throw new Error('Method not implemented.');
  }

  apiurl = "https://localhost:7266/api";

  http = inject(HttpClient);  

  saveEmployee(obj: EmployeeModel){
    return this.http.post(this.apiurl + "/EmployeeMaster", obj);
  }

  getAllEmployees(): Observable<IEmployeeListModel[]> {
    return this.http.get<IEmployeeListModel[]>(this.apiurl + "/EmployeeMaster");
  }

  getEmpById(id: number): Observable<EmployeeModel> {
    return this.http.get<EmployeeModel>(this.apiurl + "/EmployeeMaster/" + id);
  }

  updateEmployee(id: number, obj: EmployeeModel): Observable<EmployeeModel> {
  return this.http.put<EmployeeModel>(this.apiurl + "/EmployeeMaster/" + id, obj);
}

  deleteEmpById(id: number): Observable<EmployeeModel> {
    return this.http.delete<EmployeeModel>(this.apiurl + "/EmployeeMaster/" + id);
  }
}
