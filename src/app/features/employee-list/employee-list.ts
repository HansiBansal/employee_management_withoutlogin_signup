import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Employee } from '../../services/employee';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  //api service use kr reh hai
  private empService = inject(Employee);
  private fb = inject(FormBuilder);


  SelectedEmployeeId = signal<number | null>(null);


  EmployeeForm = this.fb.group({
    name: '',
    email: '',
    role: '',
    department: '',
  })



  //signal use krke list fetch kra
  employees = signal<any[]>([]);

  // //service call ngoninit kai through
  // ngOnInit(){
  //   this.empService.getEmployees().subscribe((data)=> {
  //     this.employees.set(data);
  //   })
  // }


  ngOnInit(){
    this.loadEmployees();
  }

  loadEmployees(){
    this.empService.getEmployees().subscribe((data)=>{
      this.employees.set(data);
    });
  }

  //add and edit employee
  saveEmployee(){
    if(this.SelectedEmployeeId() === null)
    {
      this.empService.addEmployee(this.EmployeeForm.value).subscribe(()=>{
        this.EmployeeForm.reset();
        this.loadEmployees();
      })
    }  
      else
      {
        this.empService.updateEmployee(
          this.SelectedEmployeeId()!,
          this.EmployeeForm.value).subscribe(()=>{
            this.cancelEdit();
            this.loadEmployees();
          })
        
      }
    }
    
  cancelEdit(){
    this.SelectedEmployeeId.set(null);
    this.EmployeeForm.reset();
  }

  editEmployee(emp: any) {
    this.SelectedEmployeeId.set(emp.id);

    this.EmployeeForm.setValue({
      name: emp.name,
      email: emp.email,
      role: emp.role,
      department: emp.department,
    })
  }

  deleteEmployee(id: number) {
    this.empService.deleteEmployee(id).subscribe(() => {
      this.loadEmployees();
    });
  }
}



