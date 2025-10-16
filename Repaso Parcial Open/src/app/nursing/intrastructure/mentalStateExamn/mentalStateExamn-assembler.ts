import {BaseAssembler} from '../../../shared/infrastructure/base-assembler';
import {MentalStateExam} from '../../domain/model/mentalStateExam.entity';
import {MentalStateExamsResource, MentalStateExamsResponse} from './mentalStateExams-response';

export class MentalStateExamsAssembler implements BaseAssembler<MentalStateExam, MentalStateExamsResource, MentalStateExamsResponse> {

  toEntitiesFromResponse(response: MentalStateExamsResponse): MentalStateExam[] {
    return response.mentalStateExams.map(mentalStateExam => this.toEntityFromResource(mentalStateExam as MentalStateExamsResource));
  }

  toEntityFromResource(resource: MentalStateExamsResource): MentalStateExam {
    return new MentalStateExam({
      id: resource.id,
      examDate: resource.examDate,
      orientationScore: resource.orientationScore,
      registrationScore: resource.registrationScore,
      attentionAndCalculationScore: resource.attentionAndCalculationScore,
      recallScore: resource.recallScore,
      languageScore: resource.languageScore,
      examinerId: resource.examinerId,
      patientId: resource.patientId
    });
  }

  toResourceFromEntity(entity: MentalStateExam): MentalStateExamsResource {
    return {
      id: entity.id,
      examDate: entity.examDate,
      orientationScore: entity.orientationScore,
      registrationScore: entity.registrationScore,
      attentionAndCalculationScore: entity.attentionAndCalculationScore,
      recallScore: entity.recallScore,
      languageScore: entity.languageScore,
      examinerId: entity.examinerId,
      patientId: entity.patientId
    } as MentalStateExamsResource;
  }
}
