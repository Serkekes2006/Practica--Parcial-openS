import {BaseApiEndpoint} from '../../../shared/infrastructure/base-api-endpoint';
import {Patient} from '../../domain/model/patient.entity';
import {PatientResource, PatientsResponse} from './patients-response';
import {PatientAssembler} from './patient-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';

export class PatientsApiEndpoint extends BaseApiEndpoint<Patient, PatientResource, PatientsResponse, PatientAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}${environment.apiEndpointPatients}`, new PatientAssembler());
  }
}
