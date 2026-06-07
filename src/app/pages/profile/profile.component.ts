import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <section class="py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="card border-0 shadow profile-card overflow-hidden">
              <div class="profile-header text-white text-center p-4">
                <img
                  src="/assets/images/profile-placeholder.jpg"
                  alt="Profile"
                  class="profile-avatar rounded-circle border border-4 border-white shadow mb-3"
                />
                <h2 class="fw-bold mb-1">Mohamed Khaled</h2>
                <p class="mb-0 opacity-75">Junior Full Stack .Net Developer</p>
              </div>
              <div class="card-body p-4">
                <div class="row g-4">
                  <div class="col-sm-6">
                    <div class="info-item">
                      <label class="text-muted small fw-semibold text-uppercase">University</label>
                      <p class="fw-bold mb-0 fs-5">Ain Shams University</p>
                    </div>
                  </div>
                  <div class="col-sm-6">
                    <div class="info-item">
                      <label class="text-muted small fw-semibold text-uppercase">Major</label>
                      <p class="fw-bold mb-0 fs-5">Computer Science</p>
                    </div>
                  </div>
                </div>
                <hr class="my-4" />
                <div>
                  <h5 class="fw-bold mb-3">Skills</h5>
                  <div class="d-flex flex-wrap gap-2">
                    <span class="skill-badge">Communication Skills</span>
  <span class="skill-badge">OOP</span>
  <span class="skill-badge">Fundamentals D.B</span>
  <span class="skill-badge">Network Workshop</span>
  <span class="skill-badge">Client Side Technologies</span>
  <span class="skill-badge">Presentation Skills</span>
  <span class="skill-badge">Intro to Gen AI</span>
  <span class="skill-badge">Source Control</span>
  <span class="skill-badge">Agile Workshop</span>
  <span class="skill-badge">HTML5 & CSS3</span>
  <span class="skill-badge">Operating System</span>
  <span class="skill-badge">Advanced SQL</span>
  <span class="skill-badge">Secure Coding</span>
  <span class="skill-badge">Data Structure</span>
  <span class="skill-badge">Bootstrap</span>
  <span class="skill-badge">ES6</span>
  <span class="skill-badge">Interview Skills</span>
  <span class="skill-badge">C#</span>
  <span class="skill-badge">Design Patterns</span>
  <span class="skill-badge">Entity Framework</span>
  <span class="skill-badge">ASP.NET MVC</span>
  <span class="skill-badge">Vibe Coding</span>
  <span class="skill-badge">API Development</span>
  <span class="skill-badge">Angular</span>
  <span class="skill-badge">Docker</span>
  <span class="skill-badge">Gen AI Programming & RAG</span>
  <span class="skill-badge">Testing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .profile-header {
      background: linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%);
    }
    .profile-avatar {
      width: 120px;
      height: 120px;
      object-fit: cover;
      background: #2a2a4a;
    }
    .info-item label {
      letter-spacing: 1px;
    }
    .skill-badge {
      background: #e8f0fe;
      color: #0d6efd;
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 500;
      font-size: 0.9rem;
    }
  `],
})
export class ProfileComponent { }
