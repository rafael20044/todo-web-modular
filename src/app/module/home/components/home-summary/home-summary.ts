import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { UiBadge, UiButton } from '../../../../shared/components';

@Component({
  imports: [UiBadge, UiButton],
  selector: 'app-home-summary',
  templateUrl: './home-summary.html',
  styleUrl: './home-summary.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeSummary {
  readonly userName = input<string>('Rafael Perez');
  readonly totalTasks = input<number>(0);
  readonly pendingCount = input<number>(0);
  readonly inProgressCount = input<number>(0);
  readonly completedCount = input<number>(0);

  readonly createTaskClicked = output<void>();

  protected readonly completionRate = computed(() => {
    const total = this.totalTasks();
    if (total === 0) {
      return 0;
    }
    return Math.round((this.completedCount() / total) * 100);
  });
}
