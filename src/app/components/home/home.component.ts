import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
openProject(_t17: { name: string; desc: string; image: string; }) {
throw new Error('Method not implemented.');
}
closeModal() {
throw new Error('Method not implemented.');
}

  typingText = 'Full Stack Developer';
  displayText = '';
  index = 0;
selectedProject: any;

  ngOnInit() {
    this.typeEffect();
  }

  isDark = true;

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('light-mode');
  }

  typeEffect() {
    if (this.index < this.typingText.length) {
      this.displayText += this.typingText.charAt(this.index);
      this.index++;
      setTimeout(() => this.typeEffect(), 80);
    }
  }
  projects = [
    {
      name: 'Random Image Generator',
      desc: 'Generate AI-based images using API integration.',
      image: 'random-img.webp'
    },
    {
      name: 'School Management App',
      desc: 'Manage students, attendance, and admin operations.',
      image: 'smslogoimg.png'
    }
  ];

  skills = [
    { name: 'Angular', icon: 'fa-brands fa-angular' },
    { name: 'React', icon: 'fa-brands fa-react' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'Express', icon: 'fa-solid fa-server' },
    { name: 'MongoDB', icon: 'fa-solid fa-database' },
    { name: 'JavaScript', icon: 'fa-brands fa-js' },
    { name: 'HTML', icon: 'fa-brands fa-html5' },
    { name: 'CSS', icon: 'fa-brands fa-css3-alt' }
  ];

  showMessage() {
    alert("Live demo is currently restricted. Contact me for access.");
  }


  ngAfterViewInit() {
    const elements = document.querySelectorAll('.animate');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    });

    elements.forEach(el => observer.observe(el));
  }
}
