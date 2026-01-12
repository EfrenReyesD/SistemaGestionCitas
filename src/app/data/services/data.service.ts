import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Patient, Appointment, Doctor } from '../models/medical.interface';
import { MOCK_PATIENTS, MOCK_APPOINTMENTS, MOCK_DOCTORS } from '../mock/data.mock';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  
  // Servicios de Pacientes
  getPatients(): Observable<Patient[]> {
    return of(MOCK_PATIENTS).pipe(delay(500));
  }

  getPatientById(id: string): Observable<Patient | undefined> {
    return of(MOCK_PATIENTS.find(p => p.id === id)).pipe(delay(300));
  }

  createPatient(patient: Omit<Patient, 'id' | 'createdAt'>): Observable<Patient> {
    const newPatient: Patient = {
      ...patient,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    MOCK_PATIENTS.push(newPatient);
    return of(newPatient).pipe(delay(700));
  }

  updatePatient(id: string, patient: Partial<Patient>): Observable<Patient | null> {
    const index = MOCK_PATIENTS.findIndex(p => p.id === id);
    if (index !== -1) {
      MOCK_PATIENTS[index] = { ...MOCK_PATIENTS[index], ...patient };
      return of(MOCK_PATIENTS[index]).pipe(delay(600));
    }
    return of(null);
  }

  // Servicios de Citas
  getAppointments(): Observable<Appointment[]> {
    return of(MOCK_APPOINTMENTS).pipe(delay(500));
  }

  getAppointmentsByDate(date: string): Observable<Appointment[]> {
    return of(MOCK_APPOINTMENTS.filter(a => a.date === date)).pipe(delay(400));
  }

  getAppointmentsByPatient(patientId: string): Observable<Appointment[]> {
    return of(MOCK_APPOINTMENTS.filter(a => a.patientId === patientId)).pipe(delay(400));
  }

  createAppointment(appointment: Omit<Appointment, 'id' | 'createdAt'>): Observable<Appointment> {
    const newAppointment: Appointment = {
      ...appointment,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    MOCK_APPOINTMENTS.push(newAppointment);
    return of(newAppointment).pipe(delay(700));
  }

  updateAppointment(id: string, appointment: Partial<Appointment>): Observable<Appointment | null> {
    const index = MOCK_APPOINTMENTS.findIndex(a => a.id === id);
    if (index !== -1) {
      MOCK_APPOINTMENTS[index] = { ...MOCK_APPOINTMENTS[index], ...appointment };
      return of(MOCK_APPOINTMENTS[index]).pipe(delay(600));
    }
    return of(null);
  }

  cancelAppointment(id: string): Observable<boolean> {
    const index = MOCK_APPOINTMENTS.findIndex(a => a.id === id);
    if (index !== -1) {
      MOCK_APPOINTMENTS[index].status = 'cancelled';
      return of(true).pipe(delay(500));
    }
    return of(false);
  }

  // Servicios de Doctores
  getDoctors(): Observable<Doctor[]> {
    return of(MOCK_DOCTORS).pipe(delay(400));
  }

  getDoctorById(id: string): Observable<Doctor | undefined> {
    return of(MOCK_DOCTORS.find(d => d.id === id)).pipe(delay(300));
  }

  // Estadísticas para Dashboard
  getStats(): Observable<{
    totalPatients: number;
    todayAppointments: number;
    pendingAppointments: number;
    completedAppointments: number;
  }> {
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = MOCK_APPOINTMENTS.filter(a => a.date === today);
    const pendingAppointments = MOCK_APPOINTMENTS.filter(a => a.status === 'scheduled');
    const completedAppointments = MOCK_APPOINTMENTS.filter(a => a.status === 'completed');

    return of({
      totalPatients: MOCK_PATIENTS.length,
      todayAppointments: todayAppointments.length,
      pendingAppointments: pendingAppointments.length,
      completedAppointments: completedAppointments.length
    }).pipe(delay(600));
  }
}