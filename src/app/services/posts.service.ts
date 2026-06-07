import { Injectable, signal } from '@angular/core';
import { Post } from '../models/post.model';

const SAMPLE_POSTS: Post[] = [
  {
    id: 1,
    title: 'The Rise of AI in Everyday Life',
    description:
      'Artificial intelligence is transforming how we work, communicate, and solve problems. From virtual assistants to predictive analytics, AI is becoming an integral part of modern life.',
    category: 'AI',
    image: '/assets/images/postAi-placeholder.jpg',
  },
  {
    id: 2,
    title: 'Building Responsive UIs with Angular',
    description:
      'Learn how to leverage Angular standalone components and Bootstrap 5 to create responsive, accessible user interfaces that look great on any device.',
    category: 'Front-End',
    image: '/assets/images/postFronEnd-placeholder.jpg',
  },
  {
    id: 3,
    title: 'RESTful API Design Best Practices',
    description:
      'Explore the principles behind well-designed REST APIs, including resource naming, status codes, pagination, and versioning strategies.',
    category: 'Back-End',
    image: '/assets/images/postBackEnd-placeholder.jpg',
  },
  {
    id: 4,
    title: 'Cross-Platform Development with Flutter',
    description:
      'Discover how Flutter enables developers to build natively compiled applications for mobile, web, and desktop from a single codebase.',
    category: 'Mobile',
    image: '/assets/images/postMobile-placeholder.jpg',
  },
  {
    id: 5,
    title: 'Machine Learning for Predictive Analytics',
    description:
      'How businesses are using ML models to forecast trends, reduce churn, and optimize operations across industries.',
    category: 'AI',
    image: '/assets/images/postMachine Learning-placeholder.jpg',
  },
  {
    id: 6,
    title: 'State Management in Modern Front-End',
    description:
      'Compare NgRx, signals, and other state management approaches in Angular to choose the right tool for your application.',
    category: 'Front-End',
    image: '/assets/images/postFronEnd Management-placeholder.jpg',
  },
];

@Injectable({ providedIn: 'root' })
export class PostsService {
  private nextId = SAMPLE_POSTS.length + 1;
  private posts = signal<Post[]>(SAMPLE_POSTS);

  getPosts() {
    return this.posts;
  }

  addPost(post: Omit<Post, 'id'>): void {
    this.posts.update((posts) => [{ ...post, id: this.nextId++ }, ...posts]);
  }

  deletePost(id: number): void {
    this.posts.update((posts) => posts.filter((p) => p.id !== id));
  }
}
