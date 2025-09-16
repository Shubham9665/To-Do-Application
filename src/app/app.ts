import { CommonModule } from '@angular/common';
// import { Component, signal, viewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Component, QueryList, ViewChildren, ElementRef } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('todoapp');
 @ViewChildren('editableSpan') editableSpans!: QueryList<ElementRef>;

title = "To do app"
count = 1
task ="";
taskList:any= [];





add() {
  let obj = {
    taskid: this.count++,
    taskname: this.task,
    completed: false,          // ✅ property name fixed
    contentEditable: false,
  };
  this.taskList.push(obj);
  // this.task = ""; // clear input after adding
}

cheked(id: any) {
  this.taskList[id].completed = !this.taskList[id].completed; // ✅ toggle
  console.log(this.taskList);
}

edit(id:any){
  // let text = prompt("Enter new updated task", this.taskList[id].taskname)

    // this.taskList[id].taskname = text
     this.taskList[id].contentEditable=!this.taskList[id].contentEditable

    // console.log(this.taskList)

    setTimeout(() => {
      const span = this.editableSpans.toArray()[id];
      if (span && this.taskList[id].contentEditable) {
        span.nativeElement.focus();
      }
    })

    



}

// cheked(id:any){
//   this.taskList[id].completed!=this.taskList[id].completed
//   console.log(this.taskList);
  

// }
  



taskDelete(id:any){
   this.taskList.splice(id,1)
  
}
}


