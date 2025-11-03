import { Component, OnInit } from '@angular/core';
import { Appointment } from './../models/appointment';


@Component({
  selector: 'app-appointment-list',
  standalone: false,
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.css'
})
export class AppointmentListComponent implements OnInit {
  appointmentTitle: string = "";
  appointmentDate: Date = new Date();
   appointments: Appointment [] = [];


   ngOnInit(): void {
     let savedAppointments = localStorage.getItem("appointments");

     this.appointments = savedAppointments ? JSON.parse(savedAppointments) : [];
   }



   addAppointment(){
     if(this.appointmentTitle.trim().length && this.appointmentDate){
      let newAppointment: Appointment = {
        id: Date.now(),
        title: this.appointmentTitle,
        date: this.appointmentDate
      };

      this.appointments.push(newAppointment);

      console.log(this.appointments);
      this.appointmentTitle = "";
      this.appointmentDate = new Date();
      localStorage.setItem("appointments", JSON.stringify(this.appointments))
     }
   }

   deleteAppointement(index: number){
    this.appointments.splice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(this.appointments))
   }
}
