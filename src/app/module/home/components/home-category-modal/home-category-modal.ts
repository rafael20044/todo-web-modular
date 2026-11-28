import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  UiButton,
  UiColorPicker,
  UiInput,
  UiModal,
} from '../../../../shared/components';
import { ICategory, ICreateCategory } from '../../../../shared/model/category/ICategory';

@Component({
  imports: [ReactiveFormsModule, UiModal, UiInput, UiColorPicker, UiButton],
  selector: 'app-home-category-modal',
  templateUrl: './home-category-modal.html',
  styleUrl: './home-category-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeCategoryModal {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly open = input<boolean>(false);
  readonly editingCategory = input<ICategory | null>(null);

  readonly closed = output<void>();
  readonly saved = output<ICreateCategory>();

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    color: ['#3B82F6', [Validators.required, Validators.pattern(/^#[A-Fa-f0-9]{6}$/)]],
  });

  constructor() {
    effect(() => {
      const category = this.editingCategory();
      if (category) {
        this.form.setValue({
          name: category.name,
          color: category.color,
        });
      } else {
        this.form.reset({
          name: '',
          color: '#3B82F6',
        });
      }
    });
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.saved.emit({
      name: raw.name.trim(),
      color: raw.color.toUpperCase(),
    });
  }
}
