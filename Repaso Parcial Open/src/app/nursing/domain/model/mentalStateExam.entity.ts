import {Patient} from './patient.entity';
import {Examiner} from './examiner.entity';

export class MentalStateExam
{
  private _id: number;
  private _patient: Patient | null;
  private _examiner: Examiner | null;
  private _examDate: Date;
  private _orientationScore: number;
  private _registrationScore: number;
  private _attentionAndCalculationScore: number;
  private _recallScore: number;
  private _languageScore: number;
  private _patientId: number;
  private _examinerId: number;

  get patientId(): number {
    return this._patientId;
  }

  set patientId(patientId: number) {
    this._patientId = patientId;
  }

  get examinerId(): number {
    return this._examinerId;
  }

  set examinerId(examinerId: number) {
    this._examinerId = examinerId;
  }

  get id(): number {
    return this._id;
  }

  set id(id: number) {
    this._id = id;
  }

  get patient(): Patient | null {
    return this._patient;
  }

  set patient(patient: Patient | null) {
    this._patient = patient;
  }

  get examiner(): Examiner | null {
    return this._examiner;
  }

  set examiner(examiner: Examiner | null) {
    this._examiner = examiner;
  }

  get examDate(): Date {
    return this._examDate;
  }

  set examDate(examDate: Date) {
    this._examDate = examDate;
  }

  get orientationScore(): number {
    return this._orientationScore;
  }

  set orientationScore(orientationScore: number) {
    this._orientationScore = orientationScore;
  }

  get registrationScore(): number {
    return this._registrationScore;
  }

  set registrationScore(registrationScore: number) {
    this._registrationScore = registrationScore;
  }

  get attentionAndCalculationScore(): number {
    return this._attentionAndCalculationScore;
  }

  set attentionAndCalculationScore(registrationScore: number) {
    this._attentionAndCalculationScore = registrationScore;
  }

  get recallScore(): number {
    return this._recallScore;
  }

  set recallScore(recallScore: number) {
    this._recallScore = recallScore;
  }

  get languageScore(): number {
    return this._languageScore;
  }

  set languageScore(languageScore: number) {
    this._languageScore = languageScore;
  }

  constructor(exam:{
    id:number,
    examDate: Date,
    orientationScore: number,
    registrationScore: number,
    attentionAndCalculationScore: number,
    recallScore: number,
    languageScore: number,
    patientId: number,
    examinerId: number,
    patient?:Patient | null,
    examiner?:Examiner | null
  })
  {
    this._id = Number(exam.id);
    this._examDate = exam.examDate;
    this._orientationScore = exam.orientationScore;
    this._registrationScore = exam.registrationScore;
    this._attentionAndCalculationScore = exam.attentionAndCalculationScore;
    this._recallScore = exam.recallScore;
    this._languageScore = exam.languageScore;
    this._patientId = exam.patientId;
    this._examinerId = exam.examinerId;
    this._patient = exam.patient ?? null;
    this._examiner = exam.examiner ?? null;
  }

  get totalScore(): number {
    return (this.orientationScore || 0) +
      (this.registrationScore || 0) +
      (this.attentionAndCalculationScore || 0) +
      (this.recallScore || 0) +
      (this.languageScore || 0);
  }
}
