import {Injectable} from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {Patient} from '../domain/model/patient.entity';
import {MentalStateExam} from '../domain/model/mentalStateExam.entity';
import {Examiner} from '../domain/model/examiner.entity';
import {HttpClient} from '@angular/common/http';
import {ExaminersApiEndpoint} from './examiner/examiners-api-endpoint';
import {MentalStateExamsApiEndpoint} from './mentalStateExamn/mentalStateExams-api-endpoint';
import {PatientsApiEndpoint} from './patient/patients-api-endpoint';
import {Observable} from 'rxjs';

/**
 * API service for managing endpoints in the learning context (courses and categories).
 */
@Injectable({providedIn: 'root'})
export class NursingApi extends BaseApi {
  private readonly examinersEndpoint:     ExaminersApiEndpoint;
  private readonly mentalStateExamsApiEndpoint:  MentalStateExamsApiEndpoint;
  private readonly patientsApiEndpoint:  PatientsApiEndpoint;

  constructor(http: HttpClient) {
    super();
    this.examinersEndpoint =    new ExaminersApiEndpoint(http);
    this.mentalStateExamsApiEndpoint = new MentalStateExamsApiEndpoint(http);
    this.patientsApiEndpoint = new PatientsApiEndpoint(http);
  }

  getExaminers(): Observable<Examiner[]> {
    return this.examinersEndpoint.getAll();
  }

  getMentalStateExams(): Observable<MentalStateExam[]> {
    return this.mentalStateExamsApiEndpoint.getAll();
  }

  getPatients(): Observable<Patient[]> {
    return this.patientsApiEndpoint.getAll();
  }
}
