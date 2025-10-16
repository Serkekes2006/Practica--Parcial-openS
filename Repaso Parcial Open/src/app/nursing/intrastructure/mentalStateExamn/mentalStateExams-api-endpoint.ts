import {BaseApiEndpoint} from '../../../shared/infrastructure/base-api-endpoint';
import {MentalStateExam} from '../../domain/model/mentalStateExam.entity';
import {MentalStateExamsResource, MentalStateExamsResponse} from './mentalStateExams-response';
import {MentalStateExamsAssembler} from './mentalStateExamn-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';

export class MentalStateExamsApiEndpoint extends BaseApiEndpoint<MentalStateExam, MentalStateExamsResource, MentalStateExamsResponse, MentalStateExamsAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}${environment.apiEndpointMentalStateExams}`, new MentalStateExamsAssembler());
  }
}
