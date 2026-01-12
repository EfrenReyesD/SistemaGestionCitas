import { User } from '../models/user.interface';
import { Patient } from '../models/medical.interface';
import { Appointment } from '../models/medical.interface';
import { Doctor } from '../models/medical.interface';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    fullName: 'Administrador Sistema',
    email: 'admin@clinica.com',
    isActive: true
  },
  {
    id: '2',
    username: 'doctor',
    password: 'doctor123',
    role: 'doctor',
    fullName: 'Dr. Juan Pérez',
    email: 'doctor@clinica.com',
    isActive: true
  },
  {
    id: '3',
    username: 'recepcion',
    password: 'recep123',
    role: 'recepcion',
    fullName: 'María García',
    email: 'recepcion@clinica.com',
    isActive: true
  }
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    firstName: 'Ana',
    lastName: 'López',
    email: 'ana.lopez@email.com',
    phone: '555-0001',
    dateOfBirth: '1985-03-15',
    address: 'Calle Principal 123',
    emergencyContact: 'Carlos López',
    emergencyPhone: '555-0002',
    medicalHistory: 'Sin antecedentes relevantes',
    createdAt: '2025-11-15T10:00:00Z'
  },
  {
    id: '2',
    firstName: 'Pedro',
    lastName: 'Martínez',
    email: 'pedro.martinez@email.com',
    phone: '555-0003',
    dateOfBirth: '1978-07-22',
    address: 'Avenida Central 456',
    emergencyContact: 'Rosa Martínez',
    emergencyPhone: '555-0004',
    medicalHistory: 'Hipertensión controlada',
    createdAt: '2025-12-05T14:30:00Z'
  },
  {
    id: '3',
    firstName: 'Carmen',
    lastName: 'Rodríguez',
    email: 'carmen.rodriguez@email.com',
    phone: '555-0005',
    dateOfBirth: '1992-11-08',
    address: 'Plaza Mayor 789',
    emergencyContact: 'Luis Rodríguez',
    emergencyPhone: '555-0006',
    createdAt: '2025-12-20T09:15:00Z'
  }
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: '1',
    firstName: 'Juan',
    lastName: 'Pérez',
    specialty: 'Medicina General',
    email: 'doctor@clinica.com',
    phone: '555-0100',
    schedule: [
      { dayOfWeek: 1, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 2, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 3, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 4, startTime: '08:00', endTime: '17:00', isAvailable: true },
      { dayOfWeek: 5, startTime: '08:00', endTime: '14:00', isAvailable: true }
    ]
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Ana López',
    doctorId: '1',
    doctorName: 'Dr. Juan Pérez',
    date: '2026-01-15',
    time: '09:00',
    status: 'scheduled',
    reason: 'Consulta general',
    notes: 'Primera consulta',
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Pedro Martínez',
    doctorId: '1',
    doctorName: 'Dr. Juan Pérez',
    date: '2026-01-14',
    time: '10:30',
    status: 'scheduled',
    reason: 'Control de presión arterial',
    createdAt: '2026-01-08T15:30:00Z'
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Carmen Rodríguez',
    doctorId: '1',
    doctorName: 'Dr. Juan Pérez',
    date: '2025-12-28',
    time: '14:00',
    status: 'completed',
    reason: 'Examen médico',
    notes: 'Paciente en buen estado general',
    createdAt: '2025-12-20T11:00:00Z'
  }
];