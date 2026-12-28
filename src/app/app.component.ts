import { Component, HostListener, Inject, PLATFORM_ID, NgZone, OnInit, AfterViewInit, OnDestroy, ViewChild, ViewChildren, QueryList, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { StarFieldComponent } from './components/star-field/star-field.component';
import { AiAssistantComponent } from './components/ai-assistant/ai-assistant.component';
import { CustomCursorComponent } from './components/custom-cursor/custom-cursor.component';

interface SearchItem {
  title: string;
  category: string;
  description: string;
  link: string;
  keywords: string[];
}

interface NavItem {
  id: string;
  label: string;
  href: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HeroComponent, AboutComponent, ExperienceComponent, ProjectsComponent, ContactComponent, StarFieldComponent, AiAssistantComponent, CustomCursorComponent],
  template: `
    <!-- Interactive Particle Cursor Trail -->
    <app-custom-cursor></app-custom-cursor>

    <!-- Moving & Twinkling Star Field Background Animation -->
    <app-star-field></app-star-field>

    <!-- Outer Guardrail Frame (diagonal cross-line rails) -->
    <div class="guardrail-frame" aria-hidden="true">
      <div class="guardrail-rail guardrail-rail-left"></div>
      <div class="guardrail-rail guardrail-rail-right"></div>
    </div>

    <div class="min-h-screen bg-transparent font-sans flex flex-col">
      
      <!-- Subtle top legibility scrim (keeps header floating & open) -->
      <div class="header-scrim" aria-hidden="true"></div>

      <!-- Floating 3-Slot Header Navigation -->
      <header class="fixed top-0 left-0 right-0 z-[100] pt-3.5 sm:pt-4 pointer-events-none">
        <div class="guardrail-header-inner flex items-center justify-between sm:grid sm:grid-cols-[1fr_auto_1fr] gap-3">
          
          <!-- Left Slot: Existing Logo (40px+ comfortable hit target, reloads current page) -->
          <div class="flex items-center justify-self-start pointer-events-auto shrink-0">
            <a href="" (click)="reloadCurrentPage($event)" title="Reload Page" aria-label="Reload Page" class="w-10 h-10 -ml-1 rounded-full flex items-center justify-center group cursor-pointer hover:bg-black/[0.04] dark:hover:bg-white/[0.06] active:scale-[0.94] transition-all duration-150 ease-out">
              <img src="assets/logo.png?v=11" alt="SA" class="w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-200 group-hover:scale-105">
            </a>
          </div>

          <!-- Center Slot: Floating Glass Pill Nav with Overshoot Spring Active Indicator + Theme Toggle -->
          <nav #navBar aria-label="Primary navigation" class="hidden sm:flex items-center justify-self-center gap-0.5 p-1.5 rounded-full nav-glass pointer-events-auto relative">
            <!-- Animated Sliding Active Pill -->
            <span
              class="nav-indicator"
              [class.is-ready]="indicatorReady"
              [style.width.px]="indicatorWidth"
              [style.transform]="'translate3d(' + indicatorLeft + 'px, 0, 0)'"
              aria-hidden="true"></span>

            <a *ngFor="let item of navItems"
               #navLink
               [attr.data-section]="item.id"
               [href]="item.href"
               (click)="onNavClick(item.id, $event)"
               [class.is-active]="activeSection === item.id"
               class="nav-link relative z-10 px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap select-none">
              {{ item.label }}
            </a>

            <!-- Subtle Hairline Divider -->
            <span class="h-4 w-px bg-black/10 dark:bg-white/15 mx-1.5 shrink-0" aria-hidden="true"></span>

            <!-- Theme Toggle inside Pill (circular reveal) -->
            <button
              type="button"
              (click)="toggleTheme($event)"
              [attr.aria-label]="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
              title="Toggle Theme"
              class="nav-icon-btn w-8 h-8 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white shrink-0">
              <i class="pi text-[13px] transition-transform duration-300" [ngClass]="isDarkMode ? 'pi-sun rotate-0' : 'pi-moon -rotate-12'"></i>
            </button>
          </nav>

          <!-- Right Slot: Circular Command Menu Button (⌘) + Mobile Controls -->
          <div class="flex items-center justify-self-end gap-2 pointer-events-auto shrink-0">
            <!-- Mobile Theme Toggle -->
            <button
              type="button"
              (click)="toggleTheme($event)"
              [attr.aria-label]="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
              title="Toggle Theme"
              class="sm:hidden w-9 h-9 rounded-full nav-glass flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-transform duration-200 active:scale-95">
              <i class="pi text-xs" [ngClass]="isDarkMode ? 'pi-sun' : 'pi-moon'"></i>
            </button>

            <!-- Command Menu Button (⌘) — opens existing Search / Ask modal -->
            <button
              type="button"
              (click)="openSearch()"
              aria-label="Open Command Menu"
              title="Command Menu (Ctrl+K / ⌘K)"
              class="cmd-trigger-btn w-9 h-9 rounded-full nav-glass flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white">
              <span class="text-[15px] leading-none font-sans">⌘</span>
            </button>

            <!-- Mobile Menu Button -->
            <button
              type="button"
              (click)="toggleMenu($event)"
              aria-label="Toggle Menu"
              [attr.aria-expanded]="isMenuOpen"
              title="Menu"
              class="sm:hidden w-9 h-9 rounded-full nav-glass flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-transform duration-200 active:scale-95">
              <i class="pi text-xs" [ngClass]="isMenuOpen ? 'pi-times' : 'pi-bars'"></i>
            </button>
          </div>

        </div>
      </header>

      <!-- Mobile Dropdown Menu -->
      <div *ngIf="isMenuOpen" 
           (click)="$event.stopPropagation()"
           class="fixed top-16 right-4 z-[120] w-52 nav-glass rounded-2xl p-2.5 flex flex-col gap-1 sm:hidden text-[13px] font-sans">
        <a *ngFor="let item of navItems"
           [href]="item.href"
           (click)="onNavClick(item.id, $event); closeMenu()"
           [ngClass]="activeSection === item.id ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-semibold' : 'text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10'"
           class="px-3.5 py-2 rounded-xl transition-colors">{{ item.label }}</a>
        <div class="border-t border-black/10 dark:border-white/10 pt-1.5 mt-1">
          <a href="assets/Saiteja_Database_Developer.pdf" target="_blank" (click)="closeMenu()" class="px-3.5 py-2 rounded-xl text-[#9a6b08] dark:text-[#e5b84b] font-semibold flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span>Resume</span>
            <i class="pi pi-download text-[10px]"></i>
          </a>
        </div>
      </div>

      <!-- Main Content Container (centered inside guardrail frame, inner sections unchanged) -->
      <main class="flex-grow guardrail-content relative z-10">
        <app-hero id="home"></app-hero>
        <app-about id="about"></app-about>
        <app-experience id="experience"></app-experience>
        <app-projects id="projects"></app-projects>
        <app-contact id="contact"></app-contact>
      </main>

      <!-- Minimalist Footer -->
      <footer class="border-t border-black/5 dark:border-neutral-900 py-8 text-xs font-mono text-neutral-500 guardrail-content relative z-10 transition-colors duration-500">
        <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>&copy; 2026 Saiteja Athmakuri</div>
          <div class="flex items-center gap-4">
            <a href="https://github.com/SAITEJA-012" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"
               class="social-icon-link w-6 h-6 shrink-0 text-neutral-500 hover:text-green-600 dark:hover:text-green-500">
              <svg class="w-5 h-5 block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/saitejaathmakuri/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"
               class="social-icon-link w-6 h-6 shrink-0 text-neutral-500 hover:text-[#0A66C2]">
              <svg class="w-5 h-5 block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <!-- TODO: Add your X profile URL below -->
            <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X" title="X"
               class="social-icon-link w-6 h-6 shrink-0 text-neutral-500 hover:text-black dark:hover:text-white">
              <svg class="w-5 h-5 block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <!-- TODO: Add your Telegram profile URL below -->
            <a href="https://t.me/" target="_blank" rel="noopener noreferrer" aria-label="Telegram" title="Telegram"
               class="social-icon-link w-6 h-6 shrink-0 text-neutral-500 hover:text-[#26A5E4]">
              <svg class="w-5 h-5 block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <!-- TODO: Add your Instagram profile URL below -->
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"
               class="social-icon-link w-6 h-6 shrink-0 text-neutral-500 hover:text-[#E4405F]">
              <svg class="w-5 h-5 block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="mailto:saitejaa.connect@gmail.com" aria-label="Email" title="Email"
               class="social-icon-link w-6 h-6 shrink-0 text-neutral-500 hover:text-[#EA4335]">
              <svg class="w-[23px] h-[23px] block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>

      <!-- Search Modal -->
      <div *ngIf="isSearchOpen" class="fixed inset-0 z-[150] flex items-start justify-center pt-[10vh] sm:pt-[15vh] px-4">
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" (click)="closeSearch()"></div>
        
        <div class="relative w-full max-w-xl bg-white dark:bg-[#111113] border border-[#0a0a0a14] dark:border-[#ffffff14] rounded-2xl shadow-[0_24px_64px_-16px_rgba(15,23,42,0.28),0_2px_6px_rgba(15,23,42,0.08)] dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.82)] overflow-hidden flex flex-col max-h-[80dvh] sm:max-h-[70vh] animate-modal-in font-sans">
          
          <div class="flex items-center px-4 py-3 border-b border-[#0a0a0a14] dark:border-[#ffffff14] focus-within:border-zinc-400 dark:focus-within:border-zinc-600 transition-colors">
            <i class="pi pi-search text-zinc-400 mr-2.5 text-sm"></i>
            <input 
              #searchInput 
              type="text" 
              [(ngModel)]="searchQuery" 
              (ngModelChange)="onSearchChange()" 
              placeholder="Search projects, skills, experience, or ask..." 
              class="w-full bg-transparent border-none outline-none focus:outline-none text-[#171717] dark:text-[#ededed] text-base sm:text-sm placeholder-zinc-400 cursor-text caret-[#171717] dark:caret-white" 
              autofocus
            >
            <button type="button" (click)="closeSearch()" aria-label="Close search" class="text-[11px] font-mono px-1.5 py-0.5 bg-[#f4f4f5] dark:bg-[#18181b] text-zinc-500 rounded active:scale-95 transition-transform shrink-0 cursor-pointer">ESC</button>
          </div>

          <div class="p-4 overflow-y-auto space-y-3">
            <div *ngIf="!searchQuery" class="space-y-2 text-xs">
              <div class="text-[10px] font-mono uppercase text-zinc-400">Quick Searches</div>
              <div class="flex flex-wrap gap-1.5">
                <button *ngFor="let p of quickPrompts" (click)="setSearchQuery(p)" class="px-2.5 py-1 rounded-md bg-[#f4f4f5] dark:bg-[#18181b] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 border border-transparent transition-all">
                  {{ p }}
                </button>
              </div>
            </div>

            <div *ngIf="searchQuery && filteredResults.length > 0" class="space-y-2">
              <a *ngFor="let r of filteredResults" [href]="r.link" (click)="navigateToItem(r.link, $event)" class="block p-3 rounded-xl hover:bg-[#f4f4f5] dark:hover:bg-[#18181b] border border-transparent hover:border-[#0a0a0a14] dark:hover:border-[#ffffff14] transition-all cursor-pointer">
                <div class="flex items-center justify-between text-xs font-semibold text-[#171717] dark:text-[#ededed]">
                  <span>{{ r.title }}</span>
                  <span class="text-[10px] font-mono text-[#9a6b08] dark:text-[#e5b84b]">{{ r.category }}</span>
                </div>
                <div class="text-[11px] text-zinc-500 mt-0.5">{{ r.description }}</div>
              </a>
            </div>

            <div *ngIf="searchQuery && filteredResults.length === 0" class="py-8 text-center text-xs text-neutral-500">
              No results found for "{{searchQuery}}"
            </div>
          </div>
        </div>
      </div>

      <!-- Built-In Minimalist Assistant -->
      <app-ai-assistant></app-ai-assistant>
    </div>
  `
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;
  @ViewChild('navBar') navBarRef?: ElementRef<HTMLElement>;
  @ViewChildren('navLink') navLinkRefs?: QueryList<ElementRef<HTMLAnchorElement>>;

  isDarkMode = false;
  isSearchOpen = false;
  isMenuOpen = false;
  activeSection = 'home';
  searchQuery = '';
  filteredResults: SearchItem[] = [];

  navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'about', label: 'Stack', href: '/stack' },
    { id: 'experience', label: 'Experience', href: '/experience' },
    { id: 'projects', label: 'Projects', href: '/projects' },
    { id: 'contact', label: 'Contact', href: '/contact' }
  ];

  // Sliding active pill coordinates inside floating nav bar
  indicatorLeft = 0;
  indicatorWidth = 0;
  indicatorReady = false;

  private scrollRevealObserver?: IntersectionObserver;
  private scrollRafId: number | null = null;
  private isClickScrolling = false;
  private clickScrollTimer?: ReturnType<typeof setTimeout>;
  private resizeHandler = () => {
    this.updateActiveSectionFromScroll();
    this.updateIndicator();
  };
  private scrollHandler = () => this.scheduleScrollSpy();
  private userInterruptScrollHandler = () => this.cancelClickScrollLock();

  quickPrompts = [
    'Featured Projects',
    'PennyPath Expense Tracker',
    'Food AI Research (ICMDRI)',
    'Java Spring Boot & AWS',
    'Database Developer Experience'
  ];

  knowledgeBase: SearchItem[] = [
    // --- Projects ---
    {
      title: 'PennyPath - Expense Tracker',
      category: 'Project',
      description: 'Personal finance and expense tracking application currently in development, built to manage daily expenses, categories, and budgets cleanly.',
      link: '#projects',
      keywords: ['project', 'projects', 'pennypath', 'penny', 'expense', 'tracker', 'finance', 'budget', 'money', 'in development', 'upcoming']
    },
    {
      title: 'Saiteja Portfolio & AI Assistant',
      category: 'Project',
      description: 'Redesigned v2.0 portfolio featuring pointer-parallax UI, interactive canvas effects, a terminal contact form via Web3Forms, and an XSS-safe conversational AI assistant.',
      link: '#projects',
      keywords: ['project', 'projects', 'portfolio', 'ai assistant', 'angular', 'typescript', 'tailwind', 'web3forms', 'vercel', 'canvas', 'star field', 'saitejaa.in']
    },
    {
      title: 'Food AI & Calorie Estimation',
      category: 'Project',
      description: 'ICMDRI published research paper. Deep learning CNN with MobileNetV2 achieving 92% classification accuracy for nutritional estimation.',
      link: '#projects',
      keywords: ['project', 'projects', 'food', 'ai', 'calorie', 'research', 'icmdri', 'mobilenetv2', 'cnn', 'python', 'tensorflow', 'opencv', 'machine learning']
    },
    {
      title: 'Real-Time Traffic Surveillance',
      category: 'Project',
      description: 'Computer vision vehicle density tracking pipeline leveraging YOLOv7 with multithreading and 96% mAP detection accuracy.',
      link: '#projects',
      keywords: ['project', 'projects', 'traffic', 'surveillance', 'yolov7', 'opencv', 'vision', 'python', 'multithreading', 'cctv', 'analytics']
    },
    {
      title: 'Intelligent Spam Classifier',
      category: 'Project',
      description: 'Natural language processing engine using TF-IDF vectorization and ensemble learning with 98.4% precision.',
      link: '#projects',
      keywords: ['project', 'projects', 'spam', 'classifier', 'nlp', 'machine learning', 'python', 'scikit-learn', 'tf-idf']
    },

    // --- Experience ---
    {
      title: 'ShipConsole - Database Developer',
      category: 'Experience',
      description: 'Full-time role leading Oracle ERP database operations, writing robust PL/SQL packages, and executing zero-downtime AWS RDS cloud migrations.',
      link: '#experience',
      keywords: ['experience', 'work', 'job', 'shipconsole', 'database', 'developer', 'oracle', 'pl/sql', 'aws', 'rds', 'current', 'full-time']
    },
    {
      title: 'ShipConsole - Software Engineering Intern',
      category: 'Experience',
      description: 'Engineered complex SQL queries and PL/SQL procedures, converting directly to full-time based on high delivery impact.',
      link: '#experience',
      keywords: ['experience', 'work', 'intern', 'internship', 'shipconsole', 'sql', 'queries']
    },
    {
      title: 'QSpiders - Java Full Stack Trainee',
      category: 'Experience',
      description: 'Completed intensive full-stack engineering curriculum across Java 17, Spring Boot, MySQL, and Web Services.',
      link: '#experience',
      keywords: ['experience', 'training', 'qspiders', 'java', 'spring boot', 'trainee', 'full stack']
    },
    {
      title: 'TechOctaNet Services - Web Development Intern',
      category: 'Experience',
      description: 'Developed responsive user interfaces using modern HTML5, CSS3, and JavaScript with cross-browser compatibility (May 2024, Remote).',
      link: '#experience',
      keywords: ['experience', 'intern', 'internship', 'techoctanet', 'web', 'html', 'css', 'javascript', 'responsive', 'remote']
    },

    // --- Skills ---
    {
      title: 'Database Architecture & PL/SQL',
      category: 'Skills',
      description: 'Oracle PL/SQL, SQL query optimization, indexes, stored procedures, MySQL, and zero-downtime ETL.',
      link: '#about',
      keywords: ['skills', 'skill', 'stack', 'database', 'sql', 'pl/sql', 'oracle', 'mysql', 'tuning', 'indexing']
    },
    {
      title: 'Backend & Java Engineering',
      category: 'Skills',
      description: 'Java 17+, Spring Boot, Hibernate JPA, RESTful APIs, OOP, and Microservices architecture.',
      link: '#about',
      keywords: ['skills', 'skill', 'stack', 'java', 'spring', 'spring boot', 'backend', 'rest', 'api', 'microservices']
    },
    {
      title: 'Cloud & DevOps Toolkit',
      category: 'Skills',
      description: 'AWS (RDS, EC2), Docker containers, Git/GitHub, Linux environments, and CI/CD workflows.',
      link: '#about',
      keywords: ['skills', 'skill', 'stack', 'cloud', 'aws', 'rds', 'ec2', 'docker', 'devops', 'git']
    },
    {
      title: 'Frontend & UI Technologies',
      category: 'Skills',
      description: 'Angular, TypeScript, Tailwind CSS, PrimeNG, JavaScript, responsive modern web design.',
      link: '#about',
      keywords: ['skills', 'skill', 'stack', 'frontend', 'angular', 'typescript', 'tailwind', 'javascript', 'html', 'css']
    },

    // --- Education, Resume & Contact ---
    {
      title: 'B.Tech in Computer Science (AI & ML)',
      category: 'Education',
      description: 'Siddhartha Institute of Engineering & Technology, Hyderabad (2021 – 2025, 8.5 CGPA).',
      link: '#about',
      keywords: ['education', 'college', 'degree', 'btech', 'cse', 'ai', 'ml', 'siddhartha']
    },
    {
      title: 'Official Resume / CV',
      category: 'Resume',
      description: 'View or download the latest resume for Saiteja Athmakuri (Database Developer & Software Engineer).',
      link: 'assets/Saiteja_Database_Developer.pdf',
      keywords: ['resume', 'cv', 'download resume', 'view resume', 'pdf', 'profile']
    },
    {
      title: 'Get In Touch / Contact Saiteja',
      category: 'Contact',
      description: 'Email: saitejaa.connect@gmail.com | Phone: +91 8309229402 | Location: Hyderabad, India.',
      link: '#contact',
      keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'whatsapp', 'linkedin', 'github', 'location', 'message']
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      try {
        if (sessionStorage.getItem('scrollToTopOnRefresh') === 'true') {
          sessionStorage.removeItem('scrollToTopOnRefresh');
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      } catch (e) { }

      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
        this.isDarkMode = true;
        document.documentElement.classList.add('p-dark', 'dark');
      } else {
        this.isDarkMode = false;
        document.documentElement.classList.remove('p-dark', 'dark');
      }
    }
  }

  private readonly sectionToPath: Record<string, string> = {
    home: '/',
    about: '/stack',
    experience: '/experience',
    projects: '/projects',
    contact: '/contact'
  };

  private resolveSectionFromUrl(): string | null {
    const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (cleanPath === 'stack' || cleanPath === 'about') return 'about';
    if (cleanPath === 'experience') return 'experience';
    if (cleanPath === 'projects') return 'projects';
    if (cleanPath === 'contact') return 'contact';
    if (cleanPath === 'home') return 'home';

    const cleanHash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (cleanHash === 'stack' || cleanHash === 'about') return 'about';
    if (cleanHash === 'experience' || cleanHash === 'projects' || cleanHash === 'contact' || cleanHash === 'home') {
      return cleanHash;
    }
    return null;
  }

  private setCleanUrl(section: string): void {
    const targetPath = this.sectionToPath[section] || '/';
    if (window.location.pathname !== targetPath || window.location.hash) {
      try {
        history.replaceState(null, '', targetPath);
      } catch (e) { }
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initScrollReveal();

      // Handle direct clean-URL loads (e.g. /stack, /experience, /projects, /contact) or legacy #hash links
      const initialSection = this.resolveSectionFromUrl();
      if (initialSection) {
        this.setCleanUrl(initialSection);
        if (initialSection !== 'home') {
          const el = document.querySelector(`main > #${initialSection}`) || document.getElementById(initialSection);
          if (el) {
            this.isClickScrolling = true;
            setTimeout(() => {
              el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
              this.setActive(initialSection);
              this.cdr.detectChanges();
              this.isClickScrolling = false;
            }, 0);
          }
        }
      }

      // Sync active section immediately (handles refreshes mid-page or direct paths)
      requestAnimationFrame(() => {
        this.updateActiveSectionFromScroll(false);
        this.updateIndicator(true);
        requestAnimationFrame(() => {
          this.indicatorReady = true;
          this.cdr.detectChanges();
        });
      });

      // Re-measure after web fonts load for crisp pill width
      if ((document as Document & { fonts?: FontFaceSet }).fonts?.ready) {
        (document as Document & { fonts?: FontFaceSet }).fonts!.ready.then(() => {
          this.updateActiveSectionFromScroll(false);
          this.updateIndicator(true);
        });
      }

      // Run scroll listeners outside Angular zone for smooth 60fps tracking
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('resize', this.resizeHandler, { passive: true });
        window.addEventListener('scroll', this.scrollHandler, { passive: true });
        window.addEventListener('wheel', this.userInterruptScrollHandler, { passive: true });
        window.addEventListener('touchmove', this.userInterruptScrollHandler, { passive: true });
      });
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('resize', this.resizeHandler);
      window.removeEventListener('scroll', this.scrollHandler);
      window.removeEventListener('wheel', this.userInterruptScrollHandler);
      window.removeEventListener('touchmove', this.userInterruptScrollHandler);
      this.scrollRevealObserver?.disconnect();
      if (this.scrollRafId !== null) {
        cancelAnimationFrame(this.scrollRafId);
      }
      if (this.clickScrollTimer) {
        clearTimeout(this.clickScrollTimer);
      }
    }
  }

  private initScrollReveal(): void {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('is-visible'));
      return;
    }

    this.scrollRevealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          this.scrollRevealObserver?.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.04,
      rootMargin: '0px 0px -16px 0px'
    });

    requestAnimationFrame(() => {
      document.querySelectorAll('.scroll-reveal').forEach(el => {
        this.scrollRevealObserver?.observe(el);
      });
    });
  }

  private scheduleScrollSpy(): void {
    if (this.scrollRafId !== null) return;
    this.scrollRafId = requestAnimationFrame(() => {
      this.scrollRafId = null;
      this.updateActiveSectionFromScroll();
    });
  }

  private cancelClickScrollLock(): void {
    if (this.isClickScrolling) {
      this.isClickScrolling = false;
      if (this.clickScrollTimer) {
        clearTimeout(this.clickScrollTimer);
        this.clickScrollTimer = undefined;
      }
      this.scheduleScrollSpy();
    }
  }

  /** Geometric scroll-spy: immune to tall sections, fast scrolling, and partial IntersectionObserver updates. */
  private updateActiveSectionFromScroll(runInZone = true): void {
    if (this.isClickScrolling) return;

    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    let nextId = 'home';

    if (scrollY < 80) {
      nextId = 'home';
    } else if (maxScroll > 0 && scrollY >= maxScroll - 40) {
      nextId = 'contact';
    } else {
      const anchorY = scrollY + Math.min(window.innerHeight * 0.35, 280);
      const sections = document.querySelectorAll<HTMLElement>('main > *[id]');
      sections.forEach(section => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (top <= anchorY && section.id) {
          nextId = section.id;
        }
      });
    }

    if (nextId !== this.activeSection) {
      if (runInZone) {
        this.ngZone.run(() => {
          this.setActive(nextId);
          this.cdr.detectChanges();
        });
      } else {
        this.setActive(nextId);
      }
    }
  }

  private updateIndicator(detect = true): void {
    if (!this.navLinkRefs || !this.navBarRef) return;
    const activeEl = this.navLinkRefs.find(
      ref => ref.nativeElement.getAttribute('data-section') === this.activeSection
    )?.nativeElement;

    if (activeEl) {
      this.indicatorLeft = activeEl.offsetLeft;
      this.indicatorWidth = activeEl.offsetWidth;
      if (detect) {
        this.cdr.detectChanges();
      }
    }
  }

  private applyThemeClass(dark: boolean): void {
    this.isDarkMode = dark;
    if (dark) {
      document.documentElement.classList.add('p-dark', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('p-dark', 'dark');
      localStorage.setItem('theme', 'light');
    }
    this.cdr.detectChanges();
  }

  toggleTheme(event?: MouseEvent): void {
    const nextDark = !this.isDarkMode;

    if (!isPlatformBrowser(this.platformId)) {
      this.applyThemeClass(nextDark);
      return;
    }

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const docWithVT = document as unknown as {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    const startVT = docWithVT.startViewTransition;

    if (!startVT || prefersReducedMotion) {
      this.applyThemeClass(nextDark);
      return;
    }

    const btn = event?.currentTarget as HTMLElement | null;
    const rect = btn?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : (event?.clientX ?? window.innerWidth / 2);
    const y = rect ? rect.top + rect.height / 2 : (event?.clientY ?? 32);
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty('--theme-transition-x', `${x}px`);
    root.style.setProperty('--theme-transition-y', `${y}px`);
    root.style.setProperty('--theme-transition-radius', `${radius}px`);
    root.classList.add('theme-transitioning');

    const transition = startVT.call(document, () => {
      this.applyThemeClass(nextDark);
    });

    transition.finished.finally(() => {
      root.classList.remove('theme-transitioning');
    });
  }

  onNavClick(section: string, event: Event): void {
    event.preventDefault();
    this.setActive(section);

    if (isPlatformBrowser(this.platformId)) {
      this.isClickScrolling = true;
      if (this.clickScrollTimer) {
        clearTimeout(this.clickScrollTimer);
      }
      this.clickScrollTimer = setTimeout(() => {
        this.isClickScrolling = false;
        this.updateActiveSectionFromScroll();
      }, 700);

      const el = document.querySelector(`main > #${section}`) || document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      this.setCleanUrl(section);
    }
  }

  reloadCurrentPage(event: Event): void {
    event.preventDefault();
    if (isPlatformBrowser(this.platformId)) {
      window.location.reload();
    }
  }

  setActive(section: string) {
    this.activeSection = section;
    if (isPlatformBrowser(this.platformId)) {
      this.updateIndicator(false);
    }
  }

  toggleMenu(event: Event) {
    event.stopPropagation();
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  openSearch() {
    this.isSearchOpen = true;
    this.searchQuery = '';
    this.filteredResults = [];
    setTimeout(() => {
      this.searchInput?.nativeElement?.focus();
    }, 50);
  }

  closeSearch() {
    this.isSearchOpen = false;
  }

  setSearchQuery(q: string) {
    this.searchQuery = q;
    this.onSearchChange();
  }

  onSearchChange() {
    const raw = this.searchQuery.toLowerCase().trim();
    if (!raw) {
      this.filteredResults = [];
      return;
    }

    // Stop words filter for natural conversational queries
    const stopWords = new Set(['a', 'an', 'the', 'and', 'or', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'me', 'my', 'his', 'is', 'are', 'show', 'tell', 'find', 'get', 'what', 'which', 'who', 'how', 'about']);
    const tokens = raw
      .replace(/[^\w\s\/-]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 0 && !stopWords.has(t));

    const queryTokens = tokens.length > 0 ? tokens : [raw];

    this.filteredResults = this.knowledgeBase.filter(item => {
      const title = item.title.toLowerCase();
      const desc = item.description.toLowerCase();
      const cat = item.category.toLowerCase();
      const keywords = item.keywords.map(k => k.toLowerCase());

      // 1. Direct match on raw query
      if (title.includes(raw) || desc.includes(raw) || cat.includes(raw) || keywords.some(k => k.includes(raw))) {
        return true;
      }

      // 2. Plural / singular normalization (e.g. 'projects' -> 'project', 'skills' -> 'skill')
      const normalizedRaw = raw.endsWith('s') ? raw.slice(0, -1) : raw;
      if (normalizedRaw.length > 2 && (title.includes(normalizedRaw) || desc.includes(normalizedRaw) || cat.includes(normalizedRaw) || keywords.some(k => k.includes(normalizedRaw)))) {
        return true;
      }

      // 3. Token-based matching
      return queryTokens.some(token => {
        const normToken = token.endsWith('s') ? token.slice(0, -1) : token;
        return title.includes(token) ||
          desc.includes(token) ||
          cat.includes(token) ||
          keywords.some(k => k.includes(token) || (normToken.length > 2 && k.includes(normToken)));
      });
    });
  }

  navigateToItem(link: string, event?: Event) {
    if (event) event.preventDefault();
    this.closeSearch();
    if (link.startsWith('#')) {
      const sectionId = link.substring(1);
      this.onNavClick(sectionId, event || new Event('click'));
    } else {
      window.open(link, '_blank');
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (this.isSearchOpen) {
        this.closeSearch();
      } else {
        this.openSearch();
      }
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeSearch();
    this.closeMenu();
  }

  @HostListener('document:click')
  onDocClick() {
    this.closeMenu();
  }
}
