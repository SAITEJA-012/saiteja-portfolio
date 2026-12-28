import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type ProjectFilter = 'all' | 'in-development' | 'web' | 'ai';
type ProjectStatus = 'live' | 'in-development' | 'completed';

interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  filterGroups: Exclude<ProjectFilter, 'all'>[];
  status: ProjectStatus;
  featured: boolean;
  metric?: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="py-12 md:py-[4.5rem] border-t border-[#0a0a0a14] dark:border-[#ffffff14] relative">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16">

        <!-- Section Header + Category Filter Pills -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 scroll-reveal">
          <div>
            <h2 class="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-[1.08] text-[#171717] dark:text-[#ededed]">
              Featured <span class="editorial-italic font-normal text-4xl sm:text-5xl">Projects</span>
            </h2>
            <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 max-w-xl">
              Live builds, work currently in development, and peer-reviewed AI research.
            </p>
          </div>

          <!-- Filter Bar (matches Tech Stack pill styling) -->
          <div class="flex flex-wrap gap-2 text-xs font-mono" role="tablist" aria-label="Filter projects">
            <button
              *ngFor="let f of filters"
              type="button"
              role="tab"
              [attr.aria-selected]="selectedFilter === f.id"
              (click)="selectedFilter = f.id"
              [ngClass]="selectedFilter === f.id
                ? 'bg-[#171717] dark:bg-white text-white dark:text-black font-semibold shadow-sm border-transparent'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-[#171717] dark:hover:text-white border-[#0a0a0a14] dark:border-[#ffffff14] hover:border-[#0a0a0a29] dark:hover:border-[#ffffff24] bg-white/70 dark:bg-[#111113]/70'"
              class="px-3.5 py-1.5 rounded-full border transition-colors inline-flex items-center gap-1.5 cursor-pointer">
              <span>{{ f.label }}</span>
              <span
                class="text-[10px] tabular-nums opacity-70"
                [ngClass]="selectedFilter === f.id ? 'text-white/80 dark:text-black/70' : 'text-zinc-400 dark:text-zinc-500'">
                {{ getFilterCount(f.id) }}
              </span>
            </button>
          </div>
        </div>

        <!-- Default Balanced Layout (All): 2-Column Flagship Row + 3-Column Research/AI Row -->
        <div *ngIf="selectedFilter === 'all'" class="space-y-4 sm:space-y-5 scroll-reveal stagger-1">

          <!-- Row 1: Flagship / Latest Builds (2 equal columns) -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            <article
              *ngFor="let p of featuredProjects; let idx = index"
              class="group relative p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111113] border transition-all duration-200 ease-out flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_18px_42px_-14px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.8)]"
              [ngClass]="p.status === 'in-development'
                ? 'border-sky-500/30 dark:border-sky-400/25 hover:border-sky-500/50 dark:hover:border-sky-400/45'
                : 'border-[#0a0a0a14] dark:border-[#ffffff14] hover:border-[#0a0a0a29] dark:hover:border-[#ffffff29]'">

              <div>
                <!-- Meta Row: Index + Category + Status Badge -->
                <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[11px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                      0{{ idx + 1 }}
                    </span>
                    <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-zinc-600 dark:text-zinc-400">
                      {{ p.category }}
                    </span>
                  </div>

                  <!-- Status Pill -->
                  <span
                    *ngIf="p.status === 'in-development'"
                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/25">
                    <span class="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></span>
                    In Development
                  </span>

                  <span
                    *ngIf="p.status === 'live'"
                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live
                  </span>
                </div>

                <!-- Title & Tagline -->
                <h3 class="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#171717] dark:text-[#ededed] group-hover:text-[#9a6b08] dark:group-hover:text-[#e5b84b] transition-colors">
                  {{ p.title }}
                </h3>
                <div class="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-1 mb-3">
                  {{ p.tagline }}
                </div>

                <!-- Description -->
                <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 max-w-[60ch]">
                  {{ p.description }}
                </p>

                <!-- Active Development Notice Strip -->
                <div
                  *ngIf="p.status === 'in-development'"
                  class="mb-5 px-3.5 py-2.5 rounded-xl bg-sky-500/[0.06] dark:bg-sky-400/[0.06] border border-sky-500/20 text-[11px] font-mono text-sky-800 dark:text-sky-300/90 flex items-center gap-2">
                  <i class="pi pi-wrench text-[11px] shrink-0"></i>
                  <span>Actively building &mdash; live preview &amp; source link coming soon.</span>
                </div>
              </div>

              <!-- Card Footer: Tech Tags + Actions -->
              <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0a0a0a14] dark:border-[#ffffff14] text-xs">
                <div class="flex flex-wrap gap-1.5">
                  <span
                    *ngFor="let t of p.tech"
                    class="px-2.5 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a10] dark:border-[#ffffff10] text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                    {{ t }}
                  </span>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <button
                    *ngIf="p.liveUrl"
                    type="button"
                    (click)="refreshPortfolio($event)"
                    title="Reload Live Portfolio"
                    class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] dark:bg-white text-white dark:text-black font-mono text-[11px] font-medium hover:opacity-85 active:scale-95 transition-all cursor-pointer">
                    <i class="pi pi-refresh text-[10px]"></i>
                    <span>Refresh</span>
                  </button>

                  <a
                    *ngIf="p.githubUrl"
                    [href]="p.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View Code on GitHub"
                    class="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#0a0a0a1f] dark:border-[#ffffff1f] font-mono text-[11px] text-zinc-700 dark:text-zinc-300 hover:border-[#9a6b08]/50 dark:hover:border-[#e5b84b]/50 hover:text-[#9a6b08] dark:hover:text-[#e5b84b] transition-colors group/code">
                    <span>Code</span>
                    <i class="pi pi-arrow-up-right text-[10px] transition-transform group-hover/code:-translate-y-0.5 group-hover/code:translate-x-0.5"></i>
                  </a>

                  <span
                    *ngIf="!p.githubUrl && !p.liveUrl"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-dashed border-sky-500/35 font-mono text-[10px] text-sky-700 dark:text-sky-400">
                    <span>Coming soon</span>
                  </span>
                </div>
              </div>
            </article>
          </div>

          <!-- Row 2: AI, Computer Vision & Research (3 equal columns — zero orphan gap) -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <article
              *ngFor="let p of secondaryProjects; let idx = index"
              class="group p-6 rounded-2xl bg-white dark:bg-[#111113] border border-[#0a0a0a14] dark:border-[#ffffff14] hover:border-[#0a0a0a29] dark:hover:border-[#ffffff29] transition-all duration-200 ease-out flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_18px_42px_-14px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.8)]">

              <div>
                <!-- Meta Row: Index + Metric Highlight -->
                <div class="flex items-center justify-between gap-2 mb-3.5">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="text-[11px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                      0{{ idx + featuredProjects.length + 1 }}
                    </span>
                    <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-zinc-600 dark:text-zinc-400 truncate">
                      {{ p.category }}
                    </span>
                  </div>

                  <span
                    *ngIf="p.metric"
                    class="text-[10px] font-mono font-medium tabular-nums text-[#9a6b08] dark:text-[#e5b84b] shrink-0">
                    {{ p.metric }}
                  </span>
                </div>

                <!-- Title & Tagline -->
                <h3 class="text-base sm:text-[17px] font-semibold tracking-[-0.02em] text-[#171717] dark:text-[#ededed] group-hover:text-[#9a6b08] dark:group-hover:text-[#e5b84b] transition-colors">
                  {{ p.title }}
                </h3>
                <div class="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1 mb-2.5">
                  {{ p.tagline }}
                </div>

                <!-- Description -->
                <p class="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {{ p.description }}
                </p>
              </div>

              <!-- Card Footer -->
              <div class="flex items-end justify-between gap-2 pt-3.5 border-t border-[#0a0a0a14] dark:border-[#ffffff14]">
                <div class="flex flex-wrap gap-1.5">
                  <span
                    *ngFor="let t of p.tech"
                    class="px-2 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                    {{ t }}
                  </span>
                </div>

                <a
                  *ngIf="p.githubUrl"
                  [href]="p.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Code on GitHub"
                  class="font-mono text-[11px] text-zinc-700 dark:text-zinc-300 hover:text-[#9a6b08] dark:hover:text-[#e5b84b] inline-flex items-center gap-1 transition-colors group/code shrink-0">
                  <span>Code</span>
                  <i class="pi pi-arrow-up-right text-[10px] transition-transform group-hover/code:-translate-y-0.5 group-hover/code:translate-x-0.5"></i>
                </a>
              </div>
            </article>
          </div>

        </div>

        <!-- Filtered View (adaptive column count so cards never look stretched or sparse) -->
        <div
          *ngIf="selectedFilter !== 'all'"
          class="grid gap-4 sm:gap-5"
          [ngClass]="{
            'grid-cols-1 max-w-2xl': filteredProjects.length === 1,
            'grid-cols-1 lg:grid-cols-2': filteredProjects.length === 2,
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3': filteredProjects.length >= 3
          }">
          <article
            *ngFor="let p of filteredProjects; let idx = index"
            class="group p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111113] border transition-all duration-200 ease-out flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_18px_42px_-14px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.8)]"
            [ngClass]="p.status === 'in-development'
              ? 'border-sky-500/30 dark:border-sky-400/25 hover:border-sky-500/50 dark:hover:border-sky-400/45'
              : 'border-[#0a0a0a14] dark:border-[#ffffff14] hover:border-[#0a0a0a29] dark:hover:border-[#ffffff29]'">

            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[11px] font-mono tabular-nums text-zinc-400 dark:text-zinc-500">
                    0{{ idx + 1 }}
                  </span>
                  <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-zinc-600 dark:text-zinc-400">
                    {{ p.category }}
                  </span>
                </div>

                <span
                  *ngIf="p.status === 'in-development'"
                  class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/25">
                  <span class="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></span>
                  In Development
                </span>

                <span
                  *ngIf="p.status === 'live'"
                  class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live
                </span>

                <span
                  *ngIf="p.status === 'completed' && p.metric"
                  class="text-[10px] font-mono font-medium tabular-nums text-[#9a6b08] dark:text-[#e5b84b] shrink-0">
                  {{ p.metric }}
                </span>
              </div>

              <h3 class="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#171717] dark:text-[#ededed] group-hover:text-[#9a6b08] dark:group-hover:text-[#e5b84b] transition-colors">
                {{ p.title }}
              </h3>
              <div class="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1 mb-2.5">
                {{ p.tagline }}
              </div>

              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                {{ p.description }}
              </p>

              <div
                *ngIf="p.status === 'in-development'"
                class="mb-5 px-3.5 py-2.5 rounded-xl bg-sky-500/[0.06] dark:bg-sky-400/[0.06] border border-sky-500/20 text-[11px] font-mono text-sky-800 dark:text-sky-300/90 flex items-center gap-2">
                <i class="pi pi-wrench text-[11px] shrink-0"></i>
                <span>Actively building &mdash; live preview &amp; source link coming soon.</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[#0a0a0a14] dark:border-[#ffffff14]">
              <div class="flex flex-wrap gap-1.5">
                <span
                  *ngFor="let t of p.tech"
                  class="px-2 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                  {{ t }}
                </span>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <button
                  *ngIf="p.liveUrl"
                  type="button"
                  (click)="refreshPortfolio($event)"
                  title="Reload Live Portfolio"
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] dark:bg-white text-white dark:text-black font-mono text-[11px] font-medium hover:opacity-85 active:scale-95 transition-all cursor-pointer">
                  <i class="pi pi-refresh text-[10px]"></i>
                  <span>Refresh</span>
                </button>

                <a
                  *ngIf="p.githubUrl"
                  [href]="p.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Code on GitHub"
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#0a0a0a1f] dark:border-[#ffffff1f] font-mono text-[11px] text-zinc-700 dark:text-zinc-300 hover:border-[#9a6b08]/50 dark:hover:border-[#e5b84b]/50 hover:text-[#9a6b08] dark:hover:text-[#e5b84b] transition-colors group/code">
                  <span>Code</span>
                  <i class="pi pi-arrow-up-right text-[10px] transition-transform group-hover/code:-translate-y-0.5 group-hover/code:translate-x-0.5"></i>
                </a>

                <span
                  *ngIf="!p.githubUrl && !p.liveUrl"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-dashed border-sky-500/35 font-mono text-[10px] text-sky-700 dark:text-sky-400">
                  <span>Coming soon</span>
                </span>
              </div>
            </div>
          </article>
        </div>

        <!-- Bottom GitHub CTA Bar -->
        <div class="mt-6 p-4 sm:p-5 rounded-2xl border border-[#0a0a0a14] dark:border-[#ffffff14] bg-white/80 dark:bg-[#111113]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 scroll-reveal stagger-2">
          <div class="flex items-center gap-3">
            <span class="w-9 h-9 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] flex items-center justify-center text-[#171717] dark:text-[#ededed] shrink-0">
              <i class="pi pi-github text-sm"></i>
            </span>
            <div>
              <div class="text-xs sm:text-sm font-medium text-[#171717] dark:text-[#ededed]">
                More code, experiments &amp; upcoming builds
              </div>
              <div class="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                github.com/SAITEJA-012
              </div>
            </div>
          </div>

          <a
            href="https://github.com/SAITEJA-012"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#0a0a0a24] dark:border-[#ffffff20] bg-[#fafafa] dark:bg-[#18181b] text-[#171717] dark:text-[#ededed] text-xs font-mono hover:border-[#9a6b08]/50 dark:hover:border-[#e5b84b]/50 hover:text-[#9a6b08] dark:hover:text-[#e5b84b] transition-colors shrink-0">
            <span>Explore GitHub</span>
            <i class="pi pi-arrow-up-right text-[10px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"></i>
          </a>
        </div>

      </div>
    </section>
  `
})
export class ProjectsComponent {
  selectedFilter: ProjectFilter = 'all';

  filters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'in-development', label: 'In Dev' },
    { id: 'web', label: 'Web & Apps' },
    { id: 'ai', label: 'AI & ML' }
  ];

  projects: Project[] = [
    {
      id: 'pennypath',
      title: 'PennyPath - Expense Tracker',
      tagline: 'Personal Finance & Budgeting App',
      category: 'Web App',
      filterGroups: ['in-development', 'web'],
      status: 'in-development',
      featured: true,
      description: 'Personal finance and expense tracking application currently in its development phase, built to help users track daily expenses, organize spending categories, and manage budgets cleanly.',
      tech: ['In Progress']
    },
    {
      id: 'portfolio',
      title: 'Saiteja Portfolio & AI Assistant',
      tagline: 'Angular 21 & Conversational AI (v2.0)',
      category: 'Frontend & AI',
      filterGroups: ['web'],
      status: 'live',
      featured: true,
      description: 'Redesigned v2.0 portfolio featuring pointer-parallax hero interactions, interactive canvas effects, a terminal contact form via Web3Forms, and an XSS-safe conversational AI assistant.',
      tech: ['Angular 21', 'TypeScript', 'Tailwind CSS', 'Web3Forms', 'Vercel'],
      githubUrl: 'https://github.com/SAITEJA-012/saiteja-portfolio',
      liveUrl: 'https://saitejaa.in/'
    },
    {
      id: 'food-ai',
      title: 'Food AI & Calorie Estimation',
      tagline: 'Deep Learning Computer Vision',
      category: 'AI / Research',
      filterGroups: ['ai'],
      status: 'completed',
      featured: false,
      metric: 'ICMDRI Published',
      description: 'Published research at ICMDRI (Top 15% innovation). Built a deep CNN computer vision model with MobileNetV2 achieving 92% accuracy for real-time nutritional estimation.',
      tech: ['Python', 'TensorFlow', 'MobileNetV2', 'OpenCV'],
      githubUrl: 'https://github.com/SAITEJA-012'
    },
    {
      id: 'traffic-surveillance',
      title: 'Real-Time Traffic Surveillance',
      tagline: 'Intelligent CCTV Analytics',
      category: 'Computer Vision',
      filterGroups: ['ai'],
      status: 'completed',
      featured: false,
      metric: '96% mAP',
      description: 'Traffic monitoring and vehicle density tracking pipeline leveraging YOLOv7 with multithreading, providing 30% execution speed enhancement across streaming video.',
      tech: ['YOLOv7', 'OpenCV', 'Python', 'Multithreading'],
      githubUrl: 'https://github.com/SAITEJA-012'
    },
    {
      id: 'spam-classifier',
      title: 'Intelligent Spam Classifier',
      tagline: 'Natural Language Processing',
      category: 'Machine Learning',
      filterGroups: ['ai'],
      status: 'completed',
      featured: false,
      metric: '98.4% Precision',
      description: 'NLP classification engine using TF-IDF term vectorization and ensemble algorithms to filter spam with high precision and minimal false positives.',
      tech: ['Python', 'Scikit-Learn', 'TF-IDF', 'NLP'],
      githubUrl: 'https://github.com/SAITEJA-012'
    }
  ];

  get featuredProjects(): Project[] {
    return this.projects.filter(p => p.featured);
  }

  get secondaryProjects(): Project[] {
    return this.projects.filter(p => !p.featured);
  }

  get filteredProjects(): Project[] {
    if (this.selectedFilter === 'all') {
      return this.projects;
    }
    return this.projects.filter(p => p.filterGroups.includes(this.selectedFilter as Exclude<ProjectFilter, 'all'>));
  }

  getFilterCount(id: ProjectFilter): number {
    if (id === 'all') return this.projects.length;
    return this.projects.filter(p => p.filterGroups.includes(id)).length;
  }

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
      } catch (e) { }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.location.reload();
    }
  }
}
