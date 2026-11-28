import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ICategory } from '../../../../shared/model/category/ICategory';

@Component({
  selector: 'app-home-sidebar',
  templateUrl: './home-sidebar.html',
  styleUrl: './home-sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeSidebar {
  readonly categories = input<readonly ICategory[]>([]);
  readonly selectedCategoryId = input<number | null>(null);
  readonly totalTasksCount = input<number>(0);

  readonly categorySelected = output<number | null>();
  readonly createCategoryClicked = output<void>();
  readonly editCategoryClicked = output<ICategory>();
  readonly deleteCategoryClicked = output<number>();
}
