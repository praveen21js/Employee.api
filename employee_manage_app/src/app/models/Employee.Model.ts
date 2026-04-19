export class EmployeeModel {
  employeeId: number = 0;
  name: string = '';
  contactNo: string = '';
  email: string = '';
  city: string = '';
  state: string = '';
  pincode: string = '';
  altContactNo: string = '';
  address: string = '';
  designationId: number = 0;
  createdDate: Date = new Date();
  modifiedDate: Date = new Date();
  role: string = '';

  constructor() {
    this.employeeId = 0;
    this.name = '';
    this.contactNo = '';
    this.email = '';
    this.city = '';
    this.state = '';
    this.pincode = '';
    this.altContactNo = '';
    this.address = '';
    this.designationId = 0;
    this.createdDate = new Date();
    this.modifiedDate = new Date();
    this.role = '';
  }
}

export interface IEmployeeListModel {
  // ── Employee fields ──────────────────
  employeeId:      number;
  name:            string;
  email:           string;
  contactNo:       string;
  altContactNo:    string;
  address:         string;
  city:            string;
  state:           string;
  pincode:         string;
  role:            string;
  createdDate:     Date;
  modifiedDate:    Date;

  // ── Designation fields ───────────────
  designationId:   number;
  designationName: string;

  // ── Department fields ────────────────
  departmentId:    number;
  departmentName:  string;
}
