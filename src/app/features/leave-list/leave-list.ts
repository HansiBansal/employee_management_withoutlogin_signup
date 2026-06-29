import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Leave } from '../../services/leave';

@Component({
  selector: 'app-leave-list',
  imports: [CommonModule],
  templateUrl: './leave-list.html',
  styleUrl: './leave-list.css',
})
export class LeaveList {
  //api call inject leave service file
  private leavesService = inject(Leave); 
  //leaves data store using signal
  leaves = signal<any[]>([]);

  ngOnInit() {
    this.leavesService.getLeaves().subscribe(data=>{
      this.leaves.set(data);
    })
  }
}
