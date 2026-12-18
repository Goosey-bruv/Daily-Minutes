import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Course {
  id: number;
  name: string;
  category: string;
  duration: string;
  fee: number;
}

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses implements OnInit {
  private route = inject(ActivatedRoute);

  selectedCategory = 'All';

  allCourses: Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: 5000 },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: 4000 },
    { id: 103, name: 'Python Programming', category: 'Development', duration: '30 hours', fee: 3500 },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: 4500 },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: 3000 },
    { id: 106, name: 'MongoDB', category: 'Database', duration: '15 hours', fee: 2500 }
  ];

  filteredCourses: Course[] = [];

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const category = params.get('category');
      if (category) {
        this.selectedCategory = category;
        this.filteredCourses = this.allCourses.filter(
          c => c.category.toLowerCase() === category.toLowerCase()
        );
      } else {
        this.selectedCategory = 'All';
        this.filteredCourses = this.allCourses;
      }
    });
  }
}
