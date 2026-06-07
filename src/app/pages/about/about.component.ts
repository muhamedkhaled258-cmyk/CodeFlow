import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="py-5">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <img
              src="/assets/images/CodeFlow.jpg"
              alt="About"
              class="img-fluid rounded shadow about-image"
            />
          </div>
          <div class="col-lg-6">
            <h1 class="fw-bold mb-3">About This Project</h1>
            <p class="text-muted fs-5 mb-4">
              This website allows users to create and manage posts using Angular.
              It is built as a demonstration of modern web development practices,
              showcasing the power of Angular 20 standalone architecture.
            </p>
            <div class="card border-0 shadow-sm mb-3">
              <div class="card-body">
                <h5 class="fw-bold mb-2">Project Goal</h5>
                <p class="text-muted mb-0">
                  To provide a fully functional content management experience using
                  Angular, TypeScript, Bootstrap 5, reactive forms, route guards,
                  custom directives, and local storage authentication.
                </p>
              </div>
            </div>
            <div class="card border-0 shadow-sm">
              <div class="card-body">
                <h5 class="fw-bold mb-2">Technologies Used</h5>
                <div class="d-flex flex-wrap gap-2">
                  <span class="badge bg-primary fs-6">Angular 20</span>
                  <span class="badge bg-success fs-6">TypeScript</span>
                  <span class="badge bg-info fs-6">Bootstrap 5</span>
                  <span class="badge bg-warning text-dark fs-6">RxJS</span>
                  <span class="badge bg-secondary fs-6">Signals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-image {
      min-height: 300px;
      object-fit: cover;
      background: #e9ecef;
    }
  `],
})
export class AboutComponent { }
