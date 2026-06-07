import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-dark text-light py-4 mt-auto">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-4 text-center text-md-start mb-2 mb-md-0">
            <h5 class="fw-bold mb-0">CodeFlow</h5>
          </div>
          <div class="col-md-4 text-center mb-2 mb-md-0">
            <small>&copy; 2026 CodeFlow. All rights reserved.</small>
          </div>
          <div class="col-md-4 text-center text-md-end">
            <a href="#" class="text-light me-3 fs-5" aria-label="Facebook">
              <i class="bi bi-facebook"></i> 
            </a>
            <a href="#" class="text-light me-3 fs-5" aria-label="Twitter">
              <i class="bi bi-twitter"></i> 
            </a>
            <a href="#" class="text-light fs-5" aria-label="GitHub">
              <i class="bi bi-github"></i> 
            </a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent { }
