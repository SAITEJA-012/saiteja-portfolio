import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TechItem {
  name: string;
  category: 'database' | 'backend' | 'cloud' | 'ai' | 'frontend';
  level: string;
  logo: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="py-12 md:py-[4.5rem] border-t border-[#0a0a0a14] dark:border-[#ffffff14] relative">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        
        <!-- Section Header -->
        <div class="mb-7 scroll-reveal">
          <h2 class="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-[1.08] text-[#171717] dark:text-[#ededed]">
            Tech Stack &amp; <span class="editorial-italic font-normal text-4xl sm:text-5xl">Foundations</span>
          </h2>
          <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">
            Hover or tap any logo to reveal its name and proficiency level.
          </p>
        </div>

        <!-- Filter Pills -->
        <div class="flex flex-wrap gap-2 mb-6 text-xs font-mono scroll-reveal stagger-1">
          <button *ngFor="let cat of categories" 
                  (click)="selectedCategory = cat.id"
                  [ngClass]="selectedCategory === cat.id ? 'bg-[#171717] dark:bg-white text-white dark:text-black font-semibold shadow-sm' : 'text-zinc-600 dark:text-zinc-400 hover:text-[#171717] dark:hover:text-white border border-[#0a0a0a14] dark:border-[#ffffff14] hover:border-[#0a0a0a29] dark:hover:border-[#ffffff24]'"
                  class="px-3.5 py-1.5 rounded-full transition-colors">
            {{ cat.label }}
          </button>
        </div>

        <!-- Minimalist Compact Logo Grid with Hover & Mobile Tap Tooltip -->
        <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3 mb-8 scroll-reveal stagger-2">
          <div *ngFor="let item of filteredSkills(); let idx = index"
               role="button"
               tabindex="0"
               [attr.aria-label]="item.name + ' - ' + item.level"
               (click)="toggleSkillTooltip(item.name, $event)"
               (keydown.enter)="toggleSkillTooltip(item.name, $event)"
               (keydown.space)="toggleSkillTooltip(item.name, $event)"
               [ngClass]="activeSkill === item.name ? 'border-[#9a6b08]/60 dark:border-[#e5b84b]/60' : 'border-[#0a0a0a14] dark:border-[#ffffff14]'"
               class="relative group h-14 sm:h-16 flex flex-col items-center justify-center p-2.5 rounded-xl bg-white dark:bg-[#111113] border hover:border-[#9a6b08]/60 dark:hover:border-[#e5b84b]/60 transition-all duration-200 cursor-pointer shadow-sm">
            
            <!-- Logo Image -->
            <img [src]="item.logo" [alt]="item.name" 
                 class="w-5 h-5 sm:w-6 sm:h-6 object-contain transition-transform duration-200 group-hover:scale-110"
                 [class.scale-110]="activeSkill === item.name">

            <!-- Hover / Tap Tooltip (edge-aware on 4-column mobile grid) -->
            <div [ngClass]="[
                   activeSkill === item.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                   getTooltipAlignClass(idx)
                 ]"
                 class="absolute -top-10 px-2.5 py-1 rounded-md bg-[#171717] dark:bg-white text-white dark:text-black text-[11px] font-mono whitespace-nowrap transition-opacity pointer-events-none z-30 shadow-lg flex items-center gap-1.5 border border-white/10 dark:border-black/10">
              <span class="font-medium">{{ item.name }}</span>
              <span class="text-[9px] px-1 py-0.2 rounded bg-[#9a6b08] dark:bg-[#18181b] text-white dark:text-[#e5b84b] font-bold">
                {{ item.level }}
              </span>
            </div>

          </div>
        </div>

        <!-- Academic & Background True Hairline Split with Spotlight Hover (blur sibling, lift hovered) -->
        <div class="metric-strip grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0a0a0a14] dark:bg-[#ffffff14] border border-[#0a0a0a14] dark:border-[#ffffff14] rounded-2xl mt-6 text-xs scroll-reveal stagger-1">
          
          <!-- Education -->
          <div class="metric-cell p-5 sm:p-6 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none bg-white/95 dark:bg-[#111113]/95 cursor-default">
            <div class="flex items-center justify-between text-zinc-500 font-mono text-[10px] uppercase tracking-wider mb-1.5">
              <span>B.Tech Degree</span>
              <span class="text-[#9a6b08] dark:text-[#e5b84b] font-medium tabular-nums">8.5 CGPA</span>
            </div>
            <div class="font-medium text-[#171717] dark:text-[#ededed] text-sm sm:text-base">
              Siddhartha Institute of Engineering &amp; Technology
            </div>
            <div class="text-zinc-500 dark:text-zinc-400 mt-1 tabular-nums">Computer Science (AI &amp; ML) &bull; 2021 &ndash; 2025</div>
          </div>

          <!-- Research Publication -->
          <div class="metric-cell p-5 sm:p-6 rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none bg-white/95 dark:bg-[#111113]/95 cursor-default">
            <div class="flex items-center justify-between text-zinc-500 font-mono text-[10px] uppercase tracking-wider mb-1.5">
              <span>Research Paper</span>
              <span class="text-[#9a6b08] dark:text-[#e5b84b] font-medium tabular-nums">Top 15%</span>
            </div>
            <div class="font-medium text-[#171717] dark:text-[#ededed] text-sm sm:text-base">
              Food AI &amp; Calorie Estimation (ICMDRI)
            </div>
            <div class="text-zinc-500 dark:text-zinc-400 mt-1">Published research using MobileNetV2 CNN (92% Accuracy)</div>
          </div>

        </div>

      </div>
    </section>
  `
})
export class AboutComponent {
  selectedCategory = 'all';
  activeSkill: string | null = null;

  categories = [
    { id: 'all', label: 'All' },
    { id: 'database', label: 'Database' },
    { id: 'backend', label: 'Backend' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'frontend', label: 'Web' }
  ];

  skills: TechItem[] = [
    { name: 'Oracle PL/SQL', category: 'database', level: 'Expert', logo: 'assets/icons/oracle.svg' },
    { name: 'MySQL & JDBC', category: 'database', level: 'Advanced', logo: 'assets/icons/mysql.svg' },
    { name: 'Java (17+ & OOP)', category: 'backend', level: 'Expert', logo: 'assets/icons/java.svg' },
    { name: 'Spring Boot REST', category: 'backend', level: 'Advanced', logo: 'assets/icons/spring.svg' },
    { name: 'Hibernate JPA', category: 'backend', level: 'Proficient', logo: 'assets/icons/hibernate.svg' },
    { name: 'AWS RDS & EC2', category: 'cloud', level: 'Advanced', logo: 'assets/icons/aws.svg' },
    { name: 'Docker', category: 'cloud', level: 'Proficient', logo: 'assets/icons/docker.svg' },
    { name: 'Git & GitHub', category: 'cloud', level: 'Advanced', logo: 'assets/icons/git.svg' },
    { name: 'Python', category: 'ai', level: 'Advanced', logo: 'assets/icons/python.svg' },
    { name: 'TensorFlow', category: 'ai', level: 'Advanced', logo: 'assets/icons/tensorflow.svg' },
    { name: 'OpenCV', category: 'ai', level: 'Advanced', logo: 'assets/icons/opencv.svg' },
    { name: 'Angular', category: 'frontend', level: 'Advanced', logo: 'assets/icons/angular.svg' },
    { name: 'HTML5', category: 'frontend', level: 'Expert', logo: 'assets/icons/html5.svg' },
    { name: 'CSS3', category: 'frontend', level: 'Expert', logo: 'assets/icons/css3.svg' },
    { name: 'Tailwind CSS', category: 'frontend', level: 'Advanced', logo: 'assets/icons/tailwindcss.svg' },
    { name: 'ServiceNow', category: 'backend', level: 'Proficient', logo: 'assets/icons/servicenow.svg' }
  ];

  filteredSkills(): TechItem[] {
    if (this.selectedCategory === 'all') {
      return this.skills;
    }
    return this.skills.filter(s => s.category === this.selectedCategory);
  }

  toggleSkillTooltip(name: string, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.activeSkill = this.activeSkill === name ? null : name;
  }

  getTooltipAlignClass(idx: number): string {
    const mod4 = idx % 4;
    if (mod4 === 0) return 'left-0 sm:left-1/2 sm:-translate-x-1/2';
    if (mod4 === 3) return 'right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
    return 'left-1/2 -translate-x-1/2';
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.activeSkill = null;
  }
}
