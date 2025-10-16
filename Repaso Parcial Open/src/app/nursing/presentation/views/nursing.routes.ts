import {Routes} from '@angular/router';

const mentalStateExamList = () =>
  import('./mental-state-exam-list/mental-state-exam-list').then(m => m.MentalStateExamList);

export const nursingRoutes: Routes = [
  { path: 'mental-state-exams', loadComponent: mentalStateExamList },
];
