import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, NgZone, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- =====================================================================
         PAGE 1: FULL-VIEWPORT HERO (60% Content / 40% Portrait Card)
         Typography: Outfit + Instrument Serif italic
         Motion & Badges: pointer-parallax + 3D tilt + floating sticker badges
         ===================================================================== -->
    <section #heroSection id="home" class="min-h-[100dvh] flex items-center pt-24 pb-32 sm:pb-24 lg:pb-20 relative overflow-x-clip">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div class="grid grid-cols-1 lg:grid-cols-[60fr_40fr] items-center gap-16 lg:gap-10 xl:gap-14">

          <!-- Left Column (60%): Display Typography + Intro -->
          <div class="flex flex-col items-start">

            <!-- Subtle Availability Pill -->
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-[#111113]/90 border border-[#0a0a0a14] dark:border-[#ffffff14] shadow-sm mb-6 sm:mb-8">
              <span class="gold-pulse-dot"></span>
              <span class="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-300">
                Open for opportunities &bull; Hyderabad, India
              </span>
            </div>

            <!-- Oversized Wordmark -->
            <h1 class="hero-wordmark mb-5 sm:mb-6">
              SAITEJA
            </h1>

            <!-- Editorial Subtitle Treatment -->
            <p class="text-xs sm:text-sm md:text-[15px] tracking-[0.18em] uppercase text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl mb-6 sm:mb-7">
              I CODE AND SCALE DATA SYSTEMS THAT
              <span class="editorial-italic normal-case tracking-normal text-[1.9rem] sm:text-[2.35rem] md:text-[2.75rem] leading-none inline-block align-baseline ml-1">
                deliver real impact.
              </span>
            </p>

            <!-- Conversational Intro -->
            <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mb-8">
              Hi, I&rsquo;m Saiteja Athmakuri &mdash; a Database Developer &amp; Software Engineer who loves turning complex schemas, slow queries, and cloud migrations into fast, dependable systems people can rely on.
            </p>

            <!-- Primary Pill CTA (one primary: Say hi) + Secondary View Resume -->
            <div class="flex flex-wrap items-center gap-3">
              <a href="/contact"
                 (click)="onSayHiClick($event)"
                 class="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#171717] dark:bg-white text-white dark:text-black text-xs sm:text-sm font-medium hover:bg-[#27272a] dark:hover:bg-zinc-200 active:scale-[0.96] transition-all duration-150 ease-out shadow-[0_12px_28px_-10px_rgba(0,0,0,0.28)]">
                <span>Say hi</span>
              </a>
              <a href="assets/Saiteja_Database_Developer.pdf" target="_blank" rel="noopener noreferrer"
                 class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#0a0a0a24] dark:border-[#ffffff20] bg-white/75 dark:bg-[#111113]/80 text-[#171717] dark:text-[#ededed] text-xs sm:text-sm font-medium hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:border-[#0a0a0a38] dark:hover:border-[#ffffff38] active:scale-[0.96] transition-all duration-150 ease-out">
                <i class="pi pi-file-pdf text-[11px] text-[#9a6b08] dark:text-[#e5b84b]"></i>
                <span>Resume</span>
                <i class="pi pi-arrow-up-right text-[10px] text-zinc-400 group-hover:text-[#171717] dark:group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
              </a>
            </div>

            <!-- Horizontal True Hairline Impact Metrics (blur siblings + pop hovered cell) -->
            <div class="metric-strip w-full mt-10 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#0a0a0a14] dark:bg-[#ffffff14] border border-[#0a0a0a14] dark:border-[#ffffff14] rounded-2xl">
              <div class="metric-cell px-4 py-4 sm:px-5 sm:py-5 rounded-tl-2xl sm:rounded-l-2xl bg-white/95 dark:bg-[#111113]/95 cursor-default">
                <div class="text-xl sm:text-2xl font-mono font-medium tabular-nums text-[#171717] dark:text-[#ededed]">1+ Yrs</div>
                <div class="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">Enterprise Software</div>
              </div>
              <div class="metric-cell px-4 py-4 sm:px-5 sm:py-5 rounded-tr-2xl sm:rounded-none bg-white/95 dark:bg-[#111113]/95 cursor-default">
                <div class="text-xl sm:text-2xl font-mono font-medium tabular-nums text-[#9a6b08] dark:text-[#e5b84b]">+35%</div>
                <div class="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">DB Performance</div>
              </div>
              <div class="metric-cell px-4 py-4 sm:px-5 sm:py-5 rounded-bl-2xl sm:rounded-none bg-white/95 dark:bg-[#111113]/95 cursor-default">
                <div class="text-xl sm:text-2xl font-mono font-medium tabular-nums text-[#171717] dark:text-[#ededed]">92%+</div>
                <div class="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">AI Precision</div>
              </div>
              <div class="metric-cell px-4 py-4 sm:px-5 sm:py-5 rounded-br-2xl sm:rounded-r-2xl bg-white/95 dark:bg-[#111113]/95 cursor-default">
                <div class="text-xl sm:text-2xl font-mono font-medium tabular-nums text-[#9a6b08] dark:text-[#e5b84b]">Top 15%</div>
                <div class="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">ICMDRI Research</div>
              </div>
            </div>

          </div>

          <!-- Right Column (40%): Pointer-Parallax Portrait Card & Floating Badges -->
          <div class="relative flex items-center justify-center py-8 sm:py-12">
            <div class="relative w-[250px] sm:w-[335px] lg:w-[345px] xl:w-[375px] select-none">

              <!-- ===== THE TILTED PORTRAIT CARD (--d: 12, crisp 3D tilt + inner photo parallax) ===== -->
              <div class="parallax-layer relative z-10" style="--d: 12;">
                <div class="tilt-card portrait-card overflow-hidden" style="--r: -3deg;">
                  <!-- Portrait Area: Clean Natural Photo with Subtle Inner Depth Movement & 1px Inner Edge -->
                  <div class="relative aspect-[4/4.35] w-full overflow-hidden bg-[#2b211c] outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
                    <img
                      src="assets/saiteja-profile.jpg"
                      alt="Saiteja Athmakuri"
                      draggable="false"
                      class="portrait-img-parallax relative z-10 w-full h-full object-cover object-[50%_72%] pointer-events-none select-none"
                    />
                  </div>

                  <!-- Bottom Caption Bar (Cream strip + Mint DEVELOPER pill) -->
                  <div class="bg-[#faf7f0] border-t-[3px] border-[#15121a] px-4 py-3 flex items-center justify-between gap-2">
                    <span class="font-bold text-[#15121a] text-sm sm:text-[15px] tracking-tight truncate">
                      Saiteja Athmakuri
                    </span>
                    <span class="px-2.5 py-0.5 rounded-full bg-[#8eebc4] border-2 border-[#15121a] shadow-[2px_2px_0_#15121a] text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-[#15121a] shrink-0">
                      Developer
                    </span>
                  </div>
                </div>
              </div>

              <!-- ===== LAYERED PARALLAX + FLOATING BADGES ===== -->

              <!-- 1. Top-Center Circle: "{ }" (Mint, --d: 36) -->
              <div class="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-20">
                <div class="parallax-layer" style="--d: 36;">
                  <div class="badge-float badge-mint w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-mono text-sm sm:text-base font-extrabold" style="--r: 6deg; --t: 6.5s; --dl: -1.2s;">
                    &#123; &#125;
                  </div>
                </div>
              </div>

              <!-- 2. Top-Right Speech Bubble: "Hey, Buddy! 👋" (Pink, --d: 26) -->
              <div class="parallax-layer pointer-events-none absolute -top-5 -right-3 sm:-right-10 z-20" style="--d: 26;">
                <div class="badge-float badge-pink px-3.5 py-1.5 rounded-2xl text-[11px] sm:text-xs font-bold whitespace-nowrap relative" style="--r: 3deg; --t: 7.4s; --dl: -0.5s;">
                  Hey, Buddy! 👋
                  <span class="absolute -bottom-1.5 left-4 w-3 h-3 rotate-45 bg-[#ff9ec7] border-r-[2.5px] border-b-[2.5px] border-[#15121a]"></span>
                </div>
              </div>

              <!-- 3. Upper-Left Circle: "</>" (Lavender, --d: 42) -->
              <div class="parallax-layer pointer-events-none absolute top-[14%] -left-4 sm:-left-12 z-20" style="--d: 42;">
                <div class="badge-float badge-lavender w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full flex items-center justify-center font-mono text-xs sm:text-sm font-extrabold" style="--r: -6deg; --t: 6.2s; --dl: -3s;">
                  &lt;/&gt;
                </div>
              </div>

              <!-- 4. Mid-Left Card: "✓ Lets build something! Together." (Cream + Mint Check, --d: 22) -->
              <div class="parallax-layer pointer-events-none absolute top-[53%] -left-5 sm:-left-16 z-20" style="--d: 22;">
                <div class="badge-float badge-cream flex items-center gap-2 px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-2xl max-w-[148px] sm:max-w-[178px]" style="--r: -2deg; --t: 8s; --dl: -2.1s;">
                  <span class="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#8eebc4] border-2 border-[#15121a] flex items-center justify-center shrink-0 text-[11px] font-black text-[#15121a]">
                    &#10003;
                  </span>
                  <div class="text-[9.5px] sm:text-[10.5px] leading-tight text-[#15121a]">
                    <div class="font-medium opacity-80">Let&rsquo;s build something!</div>
                    <div class="font-extrabold text-[10.5px] sm:text-[11.5px]">Together.</div>
                  </div>
                </div>
              </div>

              <!-- 5. Mid-Right Cluster: ";" (Pink Circle, --d: 48) + "Aww! I'm glad to see you here. 🤗" (Cream, --d: 18) -->
              <div class="parallax-layer pointer-events-none absolute top-[34%] -right-4 sm:-right-7 z-30" style="--d: 48;">
                <div class="badge-float badge-pink w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono text-base sm:text-lg font-extrabold" style="--r: 6deg; --t: 6s; --dl: -1.7s;">
                  ;
                </div>
              </div>
              <div class="parallax-layer pointer-events-none absolute top-[56%] -right-3 sm:-right-12 z-20" style="--d: 18;">
                <div class="badge-float badge-cream px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[9.5px] sm:text-[11px] font-bold whitespace-nowrap" style="--r: 2deg; --t: 7.8s; --dl: -0.9s;">
                  Aww! I&rsquo;m glad to see you here. 🤗
                </div>
              </div>

              <!-- 6. Bottom-Right Rotating Circular Stamp (--d: 14) -->
              <!-- Outer ring & curved text spin; inner smiley face stays upright & stationary -->
              <div class="parallax-layer pointer-events-none absolute -bottom-[96px] -right-3 sm:-bottom-[128px] sm:-right-10 z-20 w-[96px] h-[96px] sm:w-[126px] sm:h-[126px] flex items-center justify-center drop-shadow-[3px_3px_0px_#15121a]" style="--d: 14;">
                <!-- Spinning outer ring + curved text -->
                <svg viewBox="0 0 140 140" class="w-full h-full animate-slow-spin">
                  <defs>
                    <path id="sealCirclePath" d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0" />
                  </defs>
                  <circle cx="70" cy="70" r="65" fill="#ffd95a" stroke="#15121a" stroke-width="3" />
                  <text fill="#15121a" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace" letter-spacing="2.2">
                    <textPath href="#sealCirclePath" startOffset="0%">
                      &#x2726; CODE &#x2726; BUILD &#x2726; LEARN &#x2726; SAITEJA
                    </textPath>
                  </text>
                </svg>
                <!-- Stationary upright smiley center -->
                <svg viewBox="0 0 140 140" class="absolute inset-0 w-full h-full pointer-events-none">
                  <circle cx="70" cy="70" r="24" fill="#faf7f0" stroke="#15121a" stroke-width="2.5" />
                  <circle cx="62" cy="66" r="2.6" fill="#15121a" />
                  <circle cx="78" cy="66" r="2.6" fill="#15121a" />
                  <path d="M 60 75 Q 70 84 80 75" fill="none" stroke="#15121a" stroke-width="2.5" stroke-linecap="round" />
                  <circle cx="56" cy="73" r="3" fill="#ff9ec7" />
                  <circle cx="84" cy="73" r="3" fill="#ff9ec7" />
                </svg>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroSection', { static: true }) heroSectionRef!: ElementRef<HTMLElement>;

  private targetX = 0;
  private targetY = 0;
  private currentX = 0;
  private currentY = 0;
  private rafId: number | null = null;

  private onMouseMoveBound = (e: MouseEvent) => this.handlePointerMove(e);
  private onMouseLeaveBound = () => this.handlePointerLeave();

  constructor(
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('mousemove', this.onMouseMoveBound, { passive: true });
      document.addEventListener('mouseleave', this.onMouseLeaveBound, { passive: true });
      this.startLoop();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('mousemove', this.onMouseMoveBound);
    document.removeEventListener('mouseleave', this.onMouseLeaveBound);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  onSayHiClick(event: Event): void {
    event.preventDefault();
    if (!isPlatformBrowser(this.platformId)) return;

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.location.pathname !== '/contact' || window.location.hash) {
      try {
        history.replaceState(null, '', '/contact');
      } catch (e) { }
    }

    const nameInput = document.getElementById('term-name') as HTMLInputElement | null;
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  }

  private handlePointerMove(e: MouseEvent): void {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    this.targetX = Math.max(-1, Math.min(1, nx));
    this.targetY = Math.max(-1, Math.min(1, ny));
  }

  private handlePointerLeave(): void {
    this.targetX = 0;
    this.targetY = 0;
  }

  private startLoop(): void {
    const el = this.heroSectionRef.nativeElement;
    const tick = () => {
      this.currentX += (this.targetX - this.currentX) * 0.12;
      this.currentY += (this.targetY - this.currentY) * 0.12;

      el.style.setProperty('--mx', this.currentX.toFixed(4));
      el.style.setProperty('--my', this.currentY.toFixed(4));

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }
}
