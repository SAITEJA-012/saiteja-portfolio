import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, NgZone, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface ExperienceRole {
  role: string;
  type: 'Full-Time' | 'Internship' | 'Training';
  period: string;
  isCurrent: boolean;
  highlights: string[];
  tech: string[];
}

interface CompanyExperience {
  id: string;
  company: string;
  location: string;
  totalPeriod: string;
  isCurrent: boolean;
  subtitle?: string;
  roles: ExperienceRole[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section #expSection id="experience" class="py-16 md:py-24 border-t border-[#0a0a0a14] dark:border-[#ffffff14] relative">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16">

        <!-- Mobile-only Section Header (< lg) -->
        <div class="lg:hidden mb-10 scroll-reveal">
          <div class="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-1.5">
            02 // CAREER
          </div>
          <h2 class="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-[1.08] text-[#171717] dark:text-[#ededed]">
            Work <span class="parth-editorial-italic font-normal text-4xl sm:text-5xl">Experience</span>
          </h2>
          <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Roles, growth trajectory, and key engineering impact.
          </p>
        </div>

        <!-- 2-Column Layout: Sticky Vertically-Centered Timeline (Left) + Scrolling Cards (Right) -->
        <div class="grid grid-cols-1 lg:grid-cols-[270px_1fr] xl:grid-cols-[310px_1fr] gap-8 lg:gap-14 items-start">

          <!-- Left Column (Desktop): Heading + Vertically Centered Scroll-Linked Timeline -->
          <aside class="hidden lg:block sticky top-1/2 -translate-y-1/2 self-start py-4" aria-label="Career timeline">
            <!-- Section Header pinned cleanly with the timeline -->
            <div class="mb-9">
              <div class="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-1.5">
                02 // CAREER
              </div>
              <h2 class="text-3xl xl:text-4xl font-semibold tracking-[-0.04em] leading-[1.06] text-[#171717] dark:text-[#ededed]">
                Work <span class="parth-editorial-italic font-normal text-4xl xl:text-5xl">Experience</span>
              </h2>
            </div>

            <!-- Single-Dot Clean Timeline Rail (pure px positioning, immune to 15px root font-size) -->
            <div class="relative pl-[32px]">
              <!-- Track Background (dead center at x=8px) -->
              <div
                class="absolute left-[8px] -translate-x-1/2 top-[22px] bottom-[22px] w-[2px] rounded-full bg-[#0a0a0a14] dark:bg-[#ffffff14]"
                aria-hidden="true"
              ></div>

              <!-- Direct-DOM Scroll-Synced Gradient Progress Fill (dead center at x=8px) -->
              <div
                #fillLine
                class="absolute left-[8px] -translate-x-1/2 top-[22px] bottom-[22px] w-[2px] rounded-full origin-top will-change-transform"
                style="background: linear-gradient(to bottom, #10b981, #fb7185, #6366f1); transform: translateX(-50%) scaleY(0);"
                aria-hidden="true"
              ></div>

              <!-- Milestone Links: ONE dot per company dead-center at x=8px (32px pad - 24px offset) -->
              <nav class="flex flex-col gap-8">
                <a
                  *ngFor="let exp of experiences; let idx = index"
                  [href]="'#exp-' + exp.id"
                  (click)="scrollToCard(exp.id, $event)"
                  class="group relative h-[44px] flex flex-col justify-center cursor-pointer"
                >
                  <!-- Single Dot centered horizontally at x=8px and vertically at y=22px -->
                  <span
                    aria-hidden="true"
                    class="absolute left-[-24px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] rounded-full flex items-center justify-center transition-all duration-200 z-10"
                    [ngClass]="activeIndex === idx
                      ? 'bg-white dark:bg-[#000000] border-2 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)] scale-110'
                      : isCompleted(idx)
                        ? 'bg-[#171717] dark:bg-white border-2 border-[#171717] dark:border-white scale-75'
                        : 'bg-[#fafafa] dark:bg-[#000000] border-[1.5px] border-[#0a0a0a29] dark:border-[#ffffff29] scale-75 group-hover:border-zinc-500'"
                  >
                    <span *ngIf="activeIndex === idx" class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  </span>

                  <div
                    class="text-sm font-medium tracking-[-0.01em] leading-tight transition-colors duration-200"
                    [ngClass]="activeIndex === idx
                      ? 'text-[#171717] dark:text-[#ededed]'
                      : isCompleted(idx)
                        ? 'text-zinc-600 dark:text-zinc-300 group-hover:text-[#171717] dark:group-hover:text-white'
                        : 'text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300'"
                  >
                    {{ exp.company }}
                  </div>
                  <div
                    class="text-[11px] font-mono tabular-nums leading-tight mt-1 transition-colors duration-200"
                    [ngClass]="activeIndex === idx
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-zinc-400/80 dark:text-zinc-600'"
                  >
                    {{ exp.totalPeriod }}
                  </div>
                </a>
              </nav>
            </div>
          </aside>

          <!-- Right Column: Experience Cards Scrolling Smoothly Past the Centered Timeline -->
          <div class="relative pl-6 sm:pl-8 lg:pl-0 lg:py-[14vh]">

            <!-- Mobile-only slim left rail (< lg) -->
            <div
              class="lg:hidden absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-emerald-500/70 via-[#0a0a0a1f] to-[#0a0a0a0f] dark:via-[#ffffff24] dark:to-[#ffffff0a]"
              aria-hidden="true"
            ></div>

            <div class="space-y-8">
              <div
                *ngFor="let exp of experiences; let idx = index"
                [id]="'exp-' + exp.id"
                [ngClass]="'stagger-' + (idx + 1)"
                class="relative scroll-reveal scroll-mt-28"
              >
                <!-- Mobile-only node dot -->
                <span
                  aria-hidden="true"
                  class="lg:hidden absolute -left-6 sm:-left-8 top-6 flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#fafafa] dark:bg-[#000000] border"
                  [ngClass]="exp.isCurrent ? 'border-emerald-500' : 'border-[#0a0a0a29] dark:border-[#ffffff29]'"
                >
                  <span *ngIf="exp.isCurrent" class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span *ngIf="!exp.isCurrent" class="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500"></span>
                </span>

                <!-- Company Card (crisp pop-out lift + subtle background highlight on hover) -->
                <div
                  class="p-5 sm:p-7 rounded-2xl border transition-all duration-200 ease-out antialiased hover:-translate-y-1 hover:bg-[#fcfcfb] dark:hover:bg-[#17171b] hover:border-[#0a0a0a33] dark:hover:border-[#ffffff30] hover:shadow-[0_18px_42px_-14px_rgba(15,23,42,0.16)] dark:hover:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.82)]"
                  [ngClass]="activeIndex === idx
                    ? 'bg-white dark:bg-[#111113] border-[#0a0a0a29] dark:border-[#ffffff29] shadow-[0_16px_40px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_20px_50px_-16px_rgba(0,0,0,0.75)]'
                    : 'bg-white dark:bg-[#111113] border-[#0a0a0a14] dark:border-[#ffffff14]'"
                >

                  <!-- Company Header -->
                  <div
                    class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-4"
                    [ngClass]="exp.roles.length > 1 ? 'border-b border-[#0a0a0a10] dark:border-[#ffffff10] mb-5' : 'mb-1'"
                  >
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="font-semibold text-[#171717] dark:text-[#ededed] text-lg sm:text-xl tracking-[-0.02em]">
                        {{ exp.company }}
                      </h3>
                      <span *ngIf="exp.isCurrent" class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
                        Current
                      </span>
                      <span *ngIf="exp.subtitle" class="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        &bull; {{ exp.subtitle }}
                      </span>
                    </div>

                    <div class="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                      <span>{{ exp.location }}</span>
                      <span class="text-zinc-300 dark:text-zinc-700">|</span>
                      <span class="text-zinc-700 dark:text-zinc-300 font-medium">{{ exp.totalPeriod }}</span>
                    </div>
                  </div>

                  <!-- Single-Role Layout (QSpiders / TechOctaNet) -->
                  <ng-container *ngIf="exp.roles.length === 1">
                    <div *ngFor="let r of exp.roles">
                      <div class="flex flex-wrap items-center gap-2 mb-3">
                        <span class="text-sm sm:text-base font-medium text-[#171717] dark:text-[#ededed]">
                          {{ r.role }}
                        </span>
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-zinc-600 dark:text-zinc-400">
                          {{ r.type }}
                        </span>
                      </div>

                      <ul class="space-y-1.5 mb-4 max-w-[65ch]">
                        <li *ngFor="let h of r.highlights" class="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          <span class="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 mt-2 shrink-0"></span>
                          <span>{{ h }}</span>
                        </li>
                      </ul>

                      <div class="flex flex-wrap gap-1.5">
                        <span *ngFor="let t of r.tech"
                              class="px-2.5 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                          {{ t }}
                        </span>
                      </div>
                    </div>
                  </ng-container>

                  <!-- Nested Multi-Role Sub-Timeline (ShipConsole: Full-Time + Internship) -->
                  <div *ngIf="exp.roles.length > 1" class="relative pl-6 sm:pl-7">

                    <!-- Inner vertical connector line linking Internship -> Full-Time -->
                    <div
                      class="absolute left-[5px] top-2.5 bottom-3 w-px bg-[#0a0a0a1a] dark:bg-[#ffffff1f]"
                      aria-hidden="true"
                    ></div>

                    <div class="space-y-6">
                      <div *ngFor="let r of exp.roles" class="relative">
                        <!-- Sub-node dot -->
                        <span
                          aria-hidden="true"
                          class="absolute -left-6 sm:-left-7 top-[6px] w-[11px] h-[11px] rounded-full border-2"
                          [ngClass]="r.isCurrent
                            ? 'bg-emerald-500 border-emerald-200 dark:border-emerald-950'
                            : 'bg-white dark:bg-[#111113] border-zinc-400 dark:border-zinc-500'"
                        ></span>

                        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <h4 class="text-sm sm:text-base font-medium text-[#171717] dark:text-[#ededed]">
                              {{ r.role }}
                            </h4>
                            <span
                              class="px-2 py-0.5 rounded-md text-[10px] font-mono border"
                              [ngClass]="r.type === 'Full-Time'
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20'
                                : 'bg-[#f4f4f5] dark:bg-[#18181b] text-zinc-600 dark:text-zinc-400 border-[#0a0a0a14] dark:border-[#ffffff14]'"
                            >
                              {{ r.type }}
                            </span>
                          </div>
                          <span class="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                            {{ r.period }}
                          </span>
                        </div>

                        <ul class="space-y-1.5 mb-3.5 max-w-[65ch]">
                          <li *ngFor="let h of r.highlights" class="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            <span class="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 mt-2 shrink-0"></span>
                            <span>{{ h }}</span>
                          </li>
                        </ul>

                        <div class="flex flex-wrap gap-1.5">
                          <span *ngFor="let t of r.tech"
                                class="px-2.5 py-0.5 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
                            {{ t }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  `
})
export class ExperienceComponent implements AfterViewInit, OnDestroy {
  @ViewChild('expSection', { static: true }) expSectionRef!: ElementRef<HTMLElement>;
  @ViewChild('fillLine') fillLineRef?: ElementRef<HTMLElement>;

  activeIndex = 0;

  private rafId: number | null = null;
  private onScrollBound = () => this.scheduleUpdate();

  experiences: CompanyExperience[] = [
    {
      id: 'shipconsole',
      company: 'ShipConsole',
      location: 'Hyderabad, India',
      totalPeriod: 'Nov 2025 – Present',
      isCurrent: true,
      subtitle: 'Converted to Full-Time',
      roles: [
        {
          role: 'Database Developer',
          type: 'Full-Time',
          period: 'Feb 2026 – Present',
          isCurrent: true,
          highlights: [
            'Leading enterprise database engineering and zero-downtime migrations to AWS RDS.',
            'Writing automated PL/SQL packages and tuning ERP query performance (+35%).',
            'Optimizing high-volume transactional integrity across production environments.'
          ],
          tech: ['Oracle PL/SQL', 'AWS RDS', 'Query Optimization', 'ERP Architecture']
        },
        {
          role: 'Software Engineering Intern',
          type: 'Internship',
          period: 'Nov 2025 – Jan 2026',
          isCurrent: false,
          highlights: [
            'Built Spring Boot backend services and gained hands-on ERP architecture experience.',
            'Converted directly to full-time role based on consistent delivery and technical contribution.'
          ],
          tech: ['Java', 'Spring Boot', 'PL/SQL', 'Docker', 'AWS']
        }
      ]
    },
    {
      id: 'qspiders',
      company: 'QSpiders',
      location: 'Training Program',
      totalPeriod: 'Feb 2025 – Oct 2025',
      isCurrent: false,
      roles: [
        {
          role: 'Java Full Stack Trainee',
          type: 'Training',
          period: 'Feb 2025 – Oct 2025',
          isCurrent: false,
          highlights: [
            'Completed intensive corporate curriculum across core & enterprise Java (J2EE).',
            'Built Spring Boot REST APIs, Hibernate ORM integrations, and optimized MySQL databases.'
          ],
          tech: ['Java 17+', 'Spring Boot', 'Hibernate', 'JDBC', 'MySQL']
        }
      ]
    },
    {
      id: 'techoctanet',
      company: 'TechOctaNet Services',
      location: 'Remote',
      totalPeriod: 'May 2024',
      isCurrent: false,
      roles: [
        {
          role: 'Web Development Intern',
          type: 'Internship',
          period: 'May 2024',
          isCurrent: false,
          highlights: [
            'Developed responsive user interfaces using modern HTML5, CSS3, and JavaScript.',
            'Ensured clean cross-browser compatibility and consistent mobile layout behavior.'
          ],
          tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI']
        }
      ]
    }
  ];

  constructor(
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScrollBound, { passive: true });
      window.addEventListener('resize', this.onScrollBound, { passive: true });
      setTimeout(() => this.updateProgress(), 80);
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('scroll', this.onScrollBound);
    window.removeEventListener('resize', this.onScrollBound);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  isCompleted(idx: number): boolean {
    return idx < this.activeIndex;
  }

  scrollToCard(id: string, event: Event): void {
    event.preventDefault();
    const el = document.getElementById(`exp-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  private scheduleUpdate(): void {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.updateProgress();
    });
  }

  /** Computes an element's true layout center Y in document coordinates (ignores CSS translateY reveal transforms). */
  private getLayoutCenterY(el: HTMLElement): number {
    let top = 0;
    let node: HTMLElement | null = el;
    while (node) {
      top += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return top + el.offsetHeight * 0.5;
  }

  private updateProgress(): void {
    const readingDocY = window.scrollY + window.innerHeight * 0.5;
    const centers: number[] = [];

    for (const exp of this.experiences) {
      const card = document.getElementById(`exp-${exp.id}`);
      if (!card) return;
      centers.push(this.getLayoutCenterY(card));
    }

    const lastIdx = centers.length - 1;
    let nextProgress = 0;

    if (readingDocY <= centers[0]) {
      nextProgress = 0;
    } else if (readingDocY >= centers[lastIdx]) {
      nextProgress = 1;
    } else {
      for (let i = 0; i < lastIdx; i++) {
        if (readingDocY >= centers[i] && readingDocY <= centers[i + 1]) {
          const segLen = Math.max(1, centers[i + 1] - centers[i]);
          const localT = (readingDocY - centers[i]) / segLen;
          nextProgress = (i + localT) / lastIdx;
          break;
        }
      }
    }

    nextProgress = Math.max(0, Math.min(1, nextProgress));

    // Mutate fill line directly outside Angular zone (keep translateX(-50%) so it stays dead-center at x=8px)
    if (this.fillLineRef?.nativeElement) {
      this.fillLineRef.nativeElement.style.transform = `translateX(-50%) scaleY(${nextProgress.toFixed(4)})`;
    }

    // Active milestone snaps cleanly to nearest card center (single dot, zero double-dot offset!)
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < centers.length; i++) {
      const d = Math.abs(centers[i] - readingDocY);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }

    if (bestIdx !== this.activeIndex) {
      this.ngZone.run(() => {
        this.activeIndex = bestIdx;
      });
    }
  }
}
