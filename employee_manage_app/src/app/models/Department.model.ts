export class DepartmentModel {
  departmentId: number = 0;
  departmentName: string = '';
  isActive: boolean = false;

  constructor() {
    this.departmentId = 0;
    this.departmentName = '';
    this.isActive = false;
  }
}

export class DesignationModel {
  designationId: number = 0;
  departmentId: number = 0;
  designationName: string = '';

  constructor() {
    this.designationId = 0;
    this.departmentId = 0;
    this.designationName = '';
  }
}

export class DesignationListModel {
  designationId: number = 0;
  departmentId: number = 0;
  designationName: string = '';
  departmentName: string = '';

  constructor() {
    this.designationId = 0;
    this.departmentId = 0;
    this.designationName = '';
    this.departmentName = '';
  }
}

