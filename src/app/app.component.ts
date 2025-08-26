import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  
  // Variables
  newTask: string = '';
  priority: string = 'Medium';
  isUrgent: boolean = false;
  status: boolean = false;

  tasks: any[] = [];

  // Handlers for ngModelChange
  onTaskNameChange(value: string) {
    console.log('ngModelChange TaskName:', value);
    this.newTask = value;
  }

  onPriorityChange(value: string) {
    console.log('ngModelChange Priority:', value);
    this.priority = value;
  }

  onUrgentChange(value: boolean) {
    console.log('ngModelChange Urgent:', value);
    this.isUrgent = value;
  }

  onStatusChange(value: boolean) {
    console.log('ngModelChange Status:', value);
    this.status = value;
  }

  // Handlers for native input event
  onInputEvent(event: any) {
    console.log('Native Input Event:', event);
    // Example: get text from input box
    if (event.target.type === 'text') {
      console.log('From HTML Input:', event.target.value);
    }
    // Example: get checked from checkbox
    if (event.target.type === 'checkbox') {
      console.log('From HTML Checkbox:', event.target.checked);
    }
    // Example: get selected option
    if (event.target.tagName === 'SELECT') {
      console.log('From HTML Select:', event.target.value);
    }
    // Example: get value from radio
    if (event.target.type === 'radio') {
      console.log('From HTML Radio:', event.target.value);
    }
  }
  onBlurEvent(event: any) {
  console.log("Blur event - left the input field");
}

onChangeEvent(event: any) {
  console.log("HTML change event:", event.target.value || event.target.checked);
}

  // Add Task
  addTask() {
    this.tasks.push({
      title: this.newTask,
      priority: this.priority,
      urgent: this.isUrgent,
      status: this.status
    });

    // Clear input after adding
    this.newTask = '';
    this.isUrgent = false;
    this.status = false;
    this.priority = 'Medium';
  }


}
