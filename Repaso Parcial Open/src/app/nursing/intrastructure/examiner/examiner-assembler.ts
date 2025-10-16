import {BaseAssembler} from '../../../shared/infrastructure/base-assembler';
import {Examiner} from '../../domain/model/examiner.entity';
import {ExaminerResource, ExaminersResponse} from './examiners-respone';

export class ExaminerAssembler implements BaseAssembler<Examiner, ExaminerResource, ExaminersResponse> {

  toEntitiesFromResponse(response: ExaminersResponse): Examiner[] {
    return response.examiners.map(examiner => this.toEntityFromResource(examiner as ExaminerResource));
  }

  toEntityFromResource(resource: ExaminerResource): Examiner {
    return new Examiner({
      id: resource.id,
      firstName: resource.firstName,
      lastName: resource.lastName,
      nationalProviderIdentifier: resource.nationalProviderIdentifier
    });
  }

  toResourceFromEntity(entity: Examiner): ExaminerResource {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      nationalProviderIdentifier: entity.nationalProviderIdentifier
    } as ExaminerResource;
  }
}
