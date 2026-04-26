import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ import this

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],   // ✅ add this
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects = [
    { name: 'School Management App', desc: 'Angular + Node.js project' },
    { name: 'Portfolio Website', desc: 'Personal portfolio' }
  ];
}
