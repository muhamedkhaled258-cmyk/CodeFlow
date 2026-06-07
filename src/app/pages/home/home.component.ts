import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { PostComponent } from '../../components/post/post.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, PostComponent],
  template: `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <a
          routerLink="/posts"
          class="btn btn-dark btn-lg px-5 fw-semibold"
        >
          Get Started
        </a>
      </div>
    </section>

    <!-- Latest Posts Section -->
    <section class="py-0">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold mb-0">Latest Posts</h2>
          <a routerLink="/posts" class="btn btn-outline-primary">View All</a>
        </div>

        <div class="row g-4">
          @for (post of latestPosts; track post.id) {
            <div class="col-md-4">
              <app-post [post]="post" />
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      margin-top: 0;
      min-height: 700px;

      background-image: url('/assets/images/CodeFlow.jpg');
      background-size: contain;
      background-position: center;
      background-repeat: no-repeat;

      position: relative;
    }

    .hero-content {
      display: flex;
      justify-content: center;

      padding-top: 490px;
    }

    .hero-content .btn {
      min-width: 220px;
    }
  `],
})
export class HomeComponent {
  private postsService = inject(PostsService);
  latestPosts = this.postsService.getPosts()().slice(0, 3);
}