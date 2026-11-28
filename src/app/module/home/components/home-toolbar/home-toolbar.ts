import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TaskStatus } from '../../../../shared/model/task/ITask';

export interface StatusTab {
  readonly value: TaskStatus | 'ALL';
  readonly label: string;
}

@Component({
  selector: 'app-home-toolbar',
  templateUrl: './home-toolbar.html',
  styleUrl: './home-toolbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeToolbar {
  readonly selectedStatus = input<TaskStatus | 'ALL'>('ALL');
  readonly searchQuery = input<string>('');
  readonly filteredCount = input<number>(0);

  readonly statusChanged = output<TaskStatus | 'ALL'>();
  readonly searchChanged = output<string>();

  protected readonly statusTabs: readonly StatusTab[] = [
    { value: 'ALL', label: 'Todas' },
    { value: 'PENDING', label: 'Pendientes' },
    { value: 'IN_PROGRESS', label: 'En curso' },
    { value: 'COMPLETED', label: 'Completadas' },
    { value: 'CANCELLED', label: 'Canceladas' },
  ];

  protected onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchChanged.emit(target.value);
  }
}
