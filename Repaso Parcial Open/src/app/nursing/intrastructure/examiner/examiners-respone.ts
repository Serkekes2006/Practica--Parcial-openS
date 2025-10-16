import {BaseResource, BaseResponse} from '../../../shared/infrastructure/base-response';

export interface ExaminerResource extends BaseResource {
  id: number;
  firstName: string;
  lastName: string;
  nationalProviderIdentifier: string;
}

export interface ExaminersResponse extends BaseResponse {
  examiners: ExaminerResource[];
}
