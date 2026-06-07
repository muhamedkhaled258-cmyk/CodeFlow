import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="card border-0 shadow mb-4">
      <div class="card-body p-4">
        <h4 class="fw-bold mb-3">Add New Post</h4>
        <form [formGroup]="postForm" (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label for="title" class="form-label fw-semibold">Title</label>
            <input
              type="text"
              class="form-control"
              id="title"
              formControlName="title"
              [class.is-invalid]="title?.invalid && title?.touched"
            />
            <div class="invalid-feedback">Title is required</div>
          </div>

          <div class="mb-3">
            <label for="description" class="form-label fw-semibold">Description</label>
            <textarea
              class="form-control"
              id="description"
              rows="3"
              formControlName="description"
              [class.is-invalid]="description?.invalid && description?.touched"
            ></textarea>
            <div class="invalid-feedback">Description is required</div>
          </div>

          <div class="mb-3">
            <label for="category" class="form-label fw-semibold">Category</label>
            <select
              class="form-select"
              id="category"
              formControlName="category"
              [class.is-invalid]="category?.invalid && category?.touched"
            >
              <option value="">Select Category</option>
              <option value="AI">AI</option>
              <option value="Front-End">Front-End</option>
              <option value="Back-End">Back-End</option>
              <option value="Mobile">Mobile</option>
            </select>
            <div class="invalid-feedback">Category is required</div>
          </div>

          <div class="mb-3">
            <label for="image" class="form-label fw-semibold">Post Image</label>
            <input
              type="file"
              class="form-control"
              id="image"
              accept="image/*"
              (change)="onFileChange($event)"
            />
          </div>

          <button
            type="submit"
            class="btn btn-primary fw-semibold px-4"
            [disabled]="postForm.invalid"
          >
            Add Post
          </button>
        </form>
      </div>
    </div>
  `,
})
export class FormComponent {
  private fb = inject(FormBuilder);
  private postsService = inject(PostsService);

  postForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    category: ['', Validators.required],
  });

  selectedImageUrl: string | null = null;

  get title() { return this.postForm.get('title'); }
  get description() { return this.postForm.get('description'); }
  get category() { return this.postForm.get('category'); }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    if (!file) {
      this.selectedImageUrl = null;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.selectedImageUrl = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  onSubmit() {
    if (this.postForm.invalid) return;

    this.postsService.addPost({
      title: this.postForm.value.title!,
      description: this.postForm.value.description!,
      category: this.postForm.value.category!,
      image: this.selectedImageUrl ?? '/assets/images/post-placeholder.jpg',
    });

    this.postForm.reset();
    this.selectedImageUrl = null;
  }
}
