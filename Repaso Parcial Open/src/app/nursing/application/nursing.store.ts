import {computed, Injectable, Signal, signal} from '@angular/core';
import {Examiner} from '../domain/model/examiner.entity';
import {MentalStateExam} from '../domain/model/mentalStateExam.entity';
import {Patient} from '../domain/model/patient.entity';
import {NursingApi} from '../intrastructure/nursing.api';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class NursingStore {
  readonly patientCount = computed(() => this.patients().length);
  readonly examinerCount = computed(() => this.examiners().length);
  readonly mentalStateExamCount = computed(() => this.mentalStateExams().length);

  private readonly patientsSignal = signal<Patient[]>([]);
  readonly patients = this.patientsSignal.asReadonly();

  private readonly examinersSignal = signal<Examiner[]>([]);
  readonly examiners = this.examinersSignal.asReadonly();

  private readonly mentalStateExamsSignal = signal<MentalStateExam[]>([]);
  readonly mentalStateExams = this.mentalStateExamsSignal.asReadonly();

  private readonly loadingSignal = signal<boolean>(false);
  readonly loading = this.loadingSignal.asReadonly();

  private readonly errorSignal = signal<string | null>(null);
  readonly error = this.errorSignal.asReadonly();

  constructor(private nursingApi: NursingApi) {
    console.log('🏁 [Store] Iniciando la carga de todos los datos...'); // <-- DEBUG
    this.loadPatients();
    this.loadExaminers();
    this.loadMentalStateExam();
  }

  getPatientById(id: number): Signal<Patient | undefined> {
    return computed(() => id ? this.patients().find(c => c.id === id) : undefined);
  }

  getExaminerById(id: number): Signal<Examiner | undefined> {
    return computed(() => id ? this.examiners().find(c => c.id === id) : undefined);
  }

  getMentalStateExamById(id: number): Signal<MentalStateExam | undefined> {
    return computed(() => id ? this.mentalStateExams().find(c => c.id === id) : undefined);
  }

  /**
   * Loads all patients from the API.
   */
  private loadPatients(): void {
    console.log('➡️ [API] Solicitando pacientes...'); // <-- DEBUG
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.nursingApi.getPatients().pipe(takeUntilDestroyed()).subscribe({
      next: patients => {
        console.log('✅ [API] Pacientes RECIBIDOS:', patients); // <-- DEBUG
        this.patientsSignal.set(patients);
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load courses'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Loads all examiners from the API.
   */
  private loadExaminers(): void {
    console.log('➡️ [API] Solicitando examinadores...'); // <-- DEBUG
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.nursingApi.getExaminers().pipe(takeUntilDestroyed()).subscribe({
      next: examiners => {
        console.log('✅ [API] Examinadores RECIBIDOS:', examiners); // <-- DEBUG
        this.examinersSignal.set(examiners);
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load categories'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Loads all mental state exams from the API.
   */
  private loadMentalStateExam(): void {
    console.log('➡️ [API] Solicitando exámenes mentales...');
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.nursingApi.getMentalStateExams().pipe(takeUntilDestroyed()).subscribe({
      next: mentalStateExams => {
        console.log('✅ [API] Exámenes mentales RECIBIDOS:', mentalStateExams);
        this.mentalStateExamsSignal.set(mentalStateExams);
        this.loadingSignal.set(false);
        this.assignPatientsAndExaminersToMentalStateExams();
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load categories'));
        this.loadingSignal.set(false);
      }
    });
  }

  private assignPatientsAndExaminersToMentalStateExams(): void {
    this.mentalStateExamsSignal.update(exams =>
      exams.map(exam => this.assignPatientAndExaminerToMentalStateExam(exam))
    );
  }

  private assignPatientAndExaminerToMentalStateExam(exam: MentalStateExam): MentalStateExam {
    const patientId = exam.patientId;
    exam.patient = patientId ? this.getPatientById(patientId)() ?? null : null;

    const examinerId = exam.examinerId;
    exam.examiner = examinerId ? this.getExaminerById(examinerId)() ?? null : null;
    return exam;
  }

  private formatError(error: any, fallback: string): string {
    if (error instanceof Error) {
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    }
    return fallback;
  }
}
