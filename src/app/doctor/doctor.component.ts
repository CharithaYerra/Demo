import { Component , EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-doctor',
  templateUrl: './doctor.component.html',
  styleUrls: ['./doctor.component.css']
})
export class DoctorComponent {

   @Output() doctorSelected = new EventEmitter<string>();
  @Output() doctorDetailsViewed = new EventEmitter<number>();

  selectDoctor() {
    this.doctorSelected.emit("Dr. Ramesh (Cardiologist)");
  }

  viewDoctorDetails() {
//this.doctorDetailsViewed.emit(101);
console.log("Emitting doctor id:", 101);
  this.doctorDetailsViewed.emit(101);


  }
}
