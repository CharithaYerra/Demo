import { Component } from '@angular/core';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
  styleUrls: ['./demo.component.css']
})
export class DemoComponent {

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
   optionColor:any={};
   labelStyles:any= { 'color': 'white', 'background-color': 'lightblue', 'padding': '12px','radius':'20px' }; 
      
  //styling methods

   onPriorityChange(value: string) {
    console.log('ngModelChange Priority:', value);
    this.priority = value;
    if (value === 'High') {
      this.optionColor = {
        'color': 'white',
        'background-color': 'blue',
        'padding': '10px',
        'font-size': '20px'
      };
    } 
    else if (value === 'Low') {
      this.optionColor = {
        'color': 'black',
        'background-color': 'lightgreen',
        'padding': '15px',
        'font-size': '24px'
      };
      
  }
  else{
        this.optionColor = {
        'color': 'black',
        'background-color': 'pink',
        'padding': '15px',
        'font-size': '24px'
      };
   }
}
 buttonStyles: any = {};

  constructor() {
    this.setNormal(); // set default style
  }

  setNormal() {
    this.buttonStyles = {
      'background-color': 'blue',
      'color': 'white',
      'padding': '10px 20px',
      'border': 'none',
      'border-radius': '8px',
      'cursor': 'pointer'
    };
  }

  setHover() {
    this.buttonStyles = {
      'background-color': 'darkblue',
      'color': 'yellow',
      'padding': '10px 20px',
      'border': 'none',
      'border-radius': '8px',
      'cursor': 'pointer'
    };
  }

  setClicked() {
    this.buttonStyles = {
      'background-color': 'green',
      'color': 'white',
      'padding': '10px 20px',
      'border': 'none',
      'border-radius': '8px',
      'cursor': 'pointer'
    };
  }

  getStyles() {
  return {
    'color': 'rgb(118, 118, 229)' ,
    'font-weight':  'bold'
  };
}

}
