import {BaseAssembler} from '../../../shared/infrastructure/base-assembler';
import {Patient} from '../../domain/model/patient.entity';
import {PatientResource, PatientsResponse} from './patients-response';

export class PatientAssembler implements BaseAssembler<Patient, PatientResource, PatientsResponse> {

  toEntitiesFromResponse(response: PatientsResponse): Patient[] {
    return response.patients.map(patient => this.toEntityFromResource(patient as PatientResource));
  }

  toEntityFromResource(resource: PatientResource): Patient {
    return new Patient({
      id: resource.id,
      firstName: resource.firstName,
      lastName: resource.lastName,
      photoUrl: resource.photoUrl,
      birthDate: resource.birthDate
    });
  }

  toResourceFromEntity(entity: Patient): PatientResource {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      photoUrl: entity.photoUrl,
      birthDate: entity.birthDate
    } as PatientResource;
  }
}
