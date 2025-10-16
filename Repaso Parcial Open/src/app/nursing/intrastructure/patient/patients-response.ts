import {BaseResource, BaseResponse} from '../../../shared/infrastructure/base-response';

export interface PatientResource extends BaseResource {
  id: number;
  firstName: string;
  lastName: string;
  photoUrl: string;
  birthDate: Date;
}

export interface PatientsResponse extends BaseResponse {
  patients: PatientResource[];
}
