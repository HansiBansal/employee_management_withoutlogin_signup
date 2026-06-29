import { Component, inject, signal } from '@angular/core';
import { Employee } from '../../services/employee';
import { Leave } from '../../services/leave';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  //both api inject
  private employeeService = inject(Employee);
  private leavesService = inject(Leave);


  //dynamic data save(help of both api)
  totalEmployess = signal<number>(0);
  totalLeaves = signal<number>(0);



  activeChart = signal<'employees'| 'leaves' | null>(null);
  //(null) initial count

    ngOnInit() {
    this.employeeService.getEmployees().subscribe( data =>{
      this.totalEmployess.set(data.length);
    })

    this.leavesService.getLeaves().subscribe( data =>{
      this.totalLeaves.set(data.length);
    })
  }

  showEmpChart(){
    this.activeChart.set('employees');
  }

  showLeaveChart(){
    this.activeChart.set('leaves');
  }


}
