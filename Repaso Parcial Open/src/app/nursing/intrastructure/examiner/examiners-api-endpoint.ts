import {BaseApiEndpoint} from '../../../shared/infrastructure/base-api-endpoint';
import {Examiner} from '../../domain/model/examiner.entity';
import {ExaminerResource, ExaminersResponse} from './examiners-respone';
import {ExaminerAssembler} from './examiner-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';

export class ExaminersApiEndpoint extends BaseApiEndpoint<Examiner, ExaminerResource, ExaminersResponse, ExaminerAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}${environment.apiEndpointExaminers}`, new ExaminerAssembler());
  }
}
