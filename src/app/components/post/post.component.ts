import { Component, Input } from '@angular/core';
import { HoverPostDirective } from '../../directives/hover-post.directive';
import { CategoryDirective } from '../../directives/category.directive';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [HoverPostDirective, CategoryDirective],
  template: `
    <div class="card h-100 border-0 shadow-sm" appHoverPost>
      <img
        [src]="post.image"
        [alt]="post.title"
        class="card-img-top post-image"
      />
      <div class="card-body d-flex flex-column">
        <span [appCategory]="post.category">{{ post.category }}</span>
        <h5 class="card-title fw-bold mt-2">{{ post.title }}</h5>
        <p class="card-text text-muted flex-grow-1">{{ post.description }}</p>
      </div>
    </div>
  `,
  styles: [`
    .post-image {
      height: 180px;
      object-fit: cover;
      background: #e9ecef;
    }
  `],
})
export class PostComponent {
  @Input({ required: true }) post!: Post;
}
