import { Component, inject } from '@angular/core';
import { PostsService } from '../../services/posts.service';
import { FormComponent } from '../../components/form/form.component';
import { PostComponent } from '../../components/post/post.component';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [FormComponent, PostComponent],
  template: `
    <section class="py-0">
      <div class="container">
        <h2 class="fw-bold mb-4">Posts</h2>
        <app-form />

        <div class="row g-4 mt-2">
          @for (post of postsService.getPosts()(); track post.id) {
            <div class="col-md-4">
              <div class="position-relative">
                <app-post [post]="post" />
                <button
                  class="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 rounded-circle"
                  (click)="postsService.deletePost(post.id)"
                  title="Delete post"
                >
                  &times;
                </button>
              </div>
            </div>
          }
        </div>

        @if (postsService.getPosts()().length === 0) {
          <div class="text-center py-5">
            <p class="text-muted fs-5">No posts yet. Add your first post above!</p>
          </div>
        }
      </div>
    </section>
  `,
})
export class PostsComponent {
  postsService = inject(PostsService);
}
