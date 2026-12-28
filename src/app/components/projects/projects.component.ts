import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  tagline: string;
  category: string;
  metric: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="py-16 md:py-24 border-t border-[#0a0a0a14] dark:border-[#ffffff14] relative">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        
        <!-- Section Header -->
        <div class="mb-10 scroll-reveal">
          <div class="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-1.5">
            03 // SELECTED WORK
          </div>
          <h2 class="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-[1.08] text-[#171717] dark:text-[#ededed]">
            Featured <span class="parth-editorial-italic font-normal text-4xl sm:text-5xl">Projects</span>
          </h2>
        </div>

        <!-- Wide 2-Column Editorial Hairline Project Grid (each divider drawn once via gap-px) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#0a0a0a14] dark:bg-[#ffffff14] border border-[#0a0a0a14] dark:border-[#ffffff14] rounded-2xl overflow-hidden">
          <div *ngFor="let p of projects; let idx = index" 
               [ngClass]="'stagger-' + ((idx % 3) + 1)"
               class="p-6 sm:p-7 bg-white dark:bg-[#111113] hover:bg-[#fafafa] dark:hover:bg-[#161619] transition-colors duration-200 group flex flex-col justify-between scroll-reveal">
            
            <div>
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2.5">
                <div class="flex flex-wrap items-center gap-2.5">
                  <h3 class="text-base sm:text-lg font-semibold text-[#171717] dark:text-[#ededed] group-hover:text-[#e11d48] dark:group-hover:text-[#fb7185] transition-colors">
                    {{ p.title }}
                  </h3>
                  <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-zinc-600 dark:text-zinc-400">
                    {{ p.category }}
                  </span>
                </div>

                <button *ngIf="p.liveUrl" (click)="refreshPortfolio($event)" title="Refresh Portfolio"
                   class="text-[#e11d48] dark:text-[#fb7185] hover:scale-110 transition-transform p-0.5 flex items-center justify-center cursor-pointer shrink-0">
                  <i class="pi pi-eye text-base"></i>
                </button>
                <span *ngIf="!p.liveUrl" class="text-xs font-mono font-medium tabular-nums text-[#e11d48] dark:text-[#fb7185] shrink-0">
                  {{ p.metric }}
                </span>
              </div>

              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                {{ p.description }}
              </p>
            </div>

            <div class="flex items-center justify-between pt-3.5 border-t border-[#0a0a0a14] dark:border-[#ffffff14] text-xs">
              <div class="flex flex-wrap gap-1.5">
                <span *ngFor="let t of p.tech" 
                      class="px-2 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                  {{ t }}
                </span>
              </div>

              <a [href]="p.githubUrl" target="_blank" title="View Code on GitHub"
                 class="font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:text-[#e11d48] dark:hover:text-[#fb7185] flex items-center gap-1 transition-colors group/code shrink-0 ml-2">
                <span>Code</span>
                <i class="pi pi-arrow-up-right text-[10px] transition-transform group-hover/code:-translate-y-0.5 group-hover/code:translate-x-0.5"></i>
              </a>
            </div>

          </div>
        </div>

        <!-- Minimal GitHub Link Bar -->
        <div class="mt-10 text-center sm:text-left">
          <a href="https://github.com/SAITEJA-012" target="_blank" 
             class="inline-flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-[#171717] dark:hover:text-white transition-colors">
            <i class="pi pi-github"></i>
            <span>Explore all repositories on GitHub &rarr;</span>
          </a>
        </div>

      </div>
    </section>
  `
})
export class ProjectsComponent {
  refreshPortfolio(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      try {
        sessionStorage.setItem('scrollToTopOnRefresh', 'true');
        history.replaceState(null, '', window.location.pathname);
      } catch (e) {}
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.location.reload();
    }
  }

  projects: Project[] = [
    {
      title: 'Saiteja Developer Portfolio & AI Assistant',
      tagline: 'Angular 21 & Conversational AI',
      category: 'Frontend & AI',
      metric: '',
      description: 'High-performance minimalist portfolio featuring interactive star-field canvas physics, custom cursor animations, and a conversational AI Assistant with serverless email dispatch.',
      tech: ['Angular 21', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      githubUrl: 'https://github.com/SAITEJA-012/saiteja-portfolio',
      liveUrl: 'https://saitejaathmakuri.vercel.app'
    },
    {
      title: 'Enterprise PL/SQL Migration Toolkit',
      tagline: 'Zero-Downtime Data Architecture',
      category: 'Database',
      metric: 'Production Ready',
      description: 'Automated suite of PL/SQL packages, cursors, and schema transformation procedures built for zero-downtime ERP migrations to AWS RDS with high transactional integrity.',
      tech: ['Oracle PL/SQL', 'AWS RDS', 'Stored Procedures', 'ETL'],
      githubUrl: 'https://github.com/SAITEJA-012'
    },
    {
      title: 'Food AI & Calorie Estimation',
      tagline: 'Deep Learning Computer Vision',
      category: 'AI / Research',
      metric: 'ICMDRI Published',
      description: 'Published research at ICMDRI (Top 15% innovation). Built a deep CNN computer vision model with MobileNetV2 achieving 92% accuracy for real-time nutritional estimation.',
      tech: ['Python', 'TensorFlow', 'MobileNetV2', 'OpenCV'],
      githubUrl: 'https://github.com/SAITEJA-012'
    },
    {
      title: 'Real-Time Traffic Surveillance',
      tagline: 'Intelligent CCTV Analytics',
      category: 'Computer Vision',
      metric: '96% Detection mAP',
      description: 'Traffic monitoring and vehicle density tracking pipeline leveraging YOLOv7 with multithreading, providing 30% execution speed enhancement across streaming video.',
      tech: ['YOLOv7', 'OpenCV', 'Python', 'Multithreading'],
      githubUrl: 'https://github.com/SAITEJA-012'
    },
    {
      title: 'Library Automation & Management System',
      tagline: 'Enterprise Java Automation',
      category: 'Enterprise Java',
      metric: '+35% Efficiency',
      description: 'Institutional automation system integrating automated book issue/return tracking, algorithmic fine calculation, and notification dispatch using Java and MySQL.',
      tech: ['Java', 'MySQL', 'JDBC', 'SQL Optimization'],
      githubUrl: 'https://github.com/SAITEJA-012'
    },
    {
      title: 'Intelligent Spam Classifier',
      tagline: 'Natural Language Processing',
      category: 'Machine Learning',
      metric: '98.4% Precision',
      description: 'NLP classification engine using TF-IDF term vectorization and ensemble algorithms to filter spam with high precision and minimal false positives.',
      tech: ['Python', 'Scikit-Learn', 'TF-IDF', 'NLP'],
      githubUrl: 'https://github.com/SAITEJA-012'
    }
  ];
}
