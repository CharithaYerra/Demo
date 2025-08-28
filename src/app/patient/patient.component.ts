import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css']
})
export class PatientComponent {
 
   @Output() appointmentBooked = new EventEmitter<{name: string, age: number}>();
  @Output() formCancelled = new EventEmitter<string>();

  patientName: string = '';
  patientAge: any = null; 


  bookAppointment() {
    if (this.patientName && this.patientAge) {
      this.appointmentBooked.emit({
        name: this.patientName,
        age: this.patientAge
      });
      this.clearForm();
    } else {
      alert("Please enter both name and age.");
    }
  }

  cancelForm() {
    this.formCancelled.emit("Form Cancelled by User");
    this.clearForm();
  }

  clearForm() {
    this.patientName = '';
    this.patientAge = null;
  }

}
