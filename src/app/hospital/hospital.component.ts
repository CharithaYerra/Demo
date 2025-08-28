import { Component } from '@angular/core';

@Component({
  selector: 'app-hospital',
  templateUrl: './hospital.component.html',
  styleUrls: ['./hospital.component.css']
})
export class HospitalComponent {

  patientInfo: {name: string, age: number} | null = null;
  selectedDoctor: string = '';
  status: string = 'Pending';

  onAppointmentBooked(info: {name: string, age: number}) {
    this.patientInfo = info;
    this.status = "Appointment Booked";
  }

  onFormCancelled(msg: string) {
    this.status = msg;
    this.patientInfo = null; // reset
  }

  onDoctorSelected(doctor: string) {
    this.selectedDoctor = doctor;
  }

  onDoctorDetailsViewed(id: number) {
     console.log("Received in parent:", id);
    this.status = `Viewing details of Doctor ID: ${id}`;
  }

}
