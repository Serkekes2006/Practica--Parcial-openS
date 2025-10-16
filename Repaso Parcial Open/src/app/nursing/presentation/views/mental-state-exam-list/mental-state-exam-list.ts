import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NursingStore } from '../../../application/nursing.store';

@Component({
  selector: 'app-mental-state-exam-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mental-state-exam-list.html',
  styleUrls: ['./mental-state-exam-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MentalStateExamList {
  private readonly store = inject(NursingStore);

  readonly mentalStateExams = this.store.mentalStateExams;
  readonly loading = this.store.loading;
  readonly error = this.store.error;
}
