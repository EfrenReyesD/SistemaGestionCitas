import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DataService } from '../../../data/services/data.service';
import { Patient } from '../../../data/models/medical.interface';

@Component({
  selector: 'app-patient-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.css',
})
export class PatientForm implements OnInit {
  patientForm!: FormGroup;
  isLoading = false;
  isSubmitted = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.patientForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9\-\+\s\(\)]+$/)]],
      dateOfBirth: ['', [Validators.required]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      emergencyContact: ['', [Validators.required, Validators.minLength(2)]],
      emergencyPhone: ['', [Validators.required, Validators.pattern(/^[0-9\-\+\s\(\)]+$/)]],
      medicalHistory: [''] // Opcional
    });
  }

  onSubmit(): void {
    this.isSubmitted = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.detectChanges();

    if (this.patientForm.valid) {
      this.isLoading = true;
      this.cdr.detectChanges();
      
      const patientData = this.patientForm.value;
      
      this.dataService.createPatient(patientData).subscribe({
        next: (newPatient: Patient) => {
          this.isLoading = false;
          this.successMessage = `✅ Paciente ${newPatient.firstName} ${newPatient.lastName} registrado exitosamente. Redirigiendo a la lista...`;
          this.cdr.detectChanges();
          
          // Redirigir a la lista de pacientes después de 1.5 segundos
          setTimeout(() => {
            this.router.navigate(['/pacientes']);
          }, 1500);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = 'Error al registrar el paciente. Intente nuevamente.';
          this.cdr.detectChanges();
          console.error('Error creating patient:', error);
        }
      });
    } else {
      this.markFormGroupTouched();
      this.errorMessage = 'Por favor, complete todos los campos requeridos correctamente.';
      this.cdr.detectChanges();
    }
  }

  resetForm(): void {
    this.patientForm.reset();
    this.isSubmitted = false;
    this.successMessage = '';
    this.errorMessage = '';
  }

  goToPatientsList(): void {
    this.router.navigate(['/pacientes']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.patientForm.controls).forEach(key => {
      this.patientForm.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.patientForm.get(fieldName);
    if (field?.errors && (field.touched || this.isSubmitted)) {
      if (field.errors['required']) {
        return this.getRequiredMessage(fieldName);
      }
      if (field.errors['minlength']) {
        const minLength = field.errors['minlength'].requiredLength;
        return `Mínimo ${minLength} caracteres`;
      }
      if (field.errors['email']) {
        return 'Formato de email inválido';
      }
      if (field.errors['pattern']) {
        return fieldName.includes('Phone') ? 'Formato de teléfono inválido' : 'Formato inválido';
      }
    }
    return '';
  }

  private getRequiredMessage(fieldName: string): string {
    const messages: { [key: string]: string } = {
      'firstName': 'El nombre es requerido',
      'lastName': 'Los apellidos son requeridos',
      'email': 'El correo electrónico es requerido',
      'phone': 'El teléfono es requerido',
      'dateOfBirth': 'La fecha de nacimiento es requerida',
      'address': 'La dirección es requerida',
      'emergencyContact': 'El contacto de emergencia es requerido',
      'emergencyPhone': 'El teléfono de emergencia es requerido'
    };
    return messages[fieldName] || `Este campo es requerido`;
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.patientForm.get(fieldName);
    return !!(field?.errors && (field.touched || this.isSubmitted));
  }
}
