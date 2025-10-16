import {BaseResource, BaseResponse} from '../../../shared/infrastructure/base-response';

export interface MentalStateExamsResource extends BaseResource {
  id: number;
  examDate: Date;
  orientationScore: number;
  registrationScore: number;
  attentionAndCalculationScore: number;
  recallScore: number;
  languageScore: number;
  examinerId: number;
  patientId: number;
}

export interface MentalStateExamsResponse extends BaseResponse {
  mentalStateExams: MentalStateExamsResource[];
}
