import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-custom-cursor',
  standalone: true,
  imports: [CommonModule],
  template: ``,
  styles: [`
    :host {
      display: none;
    }
  `]
})
export class CustomCursorComponent implements AfterViewInit, OnDestroy {
  private animationFrameId: number | null = null;
  private elements: HTMLElement[] = [];
  private positions: { x: number; y: number }[] = [];
  private targetX = -100;
  private targetY = -100;
  private isVisible = false;
  private numParticles = 32;
  private isHoveringClickable = false;

  private onMouseMoveBound = this.onMouseMove.bind(this);
  private onMouseLeaveBound = this.onMouseLeave.bind(this);
  private onMouseEnterBound = this.onMouseEnter.bind(this);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Check touch device or reduced motion
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    this.ngZone.runOutsideAngular(() => {
      this.initCursorParticles();
      this.startAnimation();

      window.addEventListener('mousemove', this.onMouseMoveBound, { passive: true });
      document.addEventListener('mouseleave', this.onMouseLeaveBound, { passive: true });
      document.addEventListener('mouseenter', this.onMouseEnterBound, { passive: true });
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    window.removeEventListener('mousemove', this.onMouseMoveBound);
    document.removeEventListener('mouseleave', this.onMouseLeaveBound);
    document.removeEventListener('mouseenter', this.onMouseEnterBound);

    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }

    this.elements.forEach(el => el.remove());
    this.elements = [];
    this.positions = [];
  }

  private isDarkTheme(): boolean {
    return document.documentElement.classList.contains('dark') || 
           document.documentElement.classList.contains('p-dark') || 
           document.body.classList.contains('dark');
  }

  private initCursorParticles(): void {
    const isDark = this.isDarkTheme();

    for (let i = 0; i < this.numParticles; i++) {
      const el = document.createElement('div');
      el.className = 'custom-cursor-particle';

      const size = Math.max(2.2, 8.1 - i * 0.16);
      const opacityFactor = Math.max(0.035, 0.48 - i * 0.014);

      el.style.position = 'fixed';
      el.style.top = '0';
      el.style.left = '0';
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.pointerEvents = 'none';
      el.style.borderRadius = '50%';
      el.style.zIndex = '99999';
      el.style.transform = 'translate(-50%, -50%)';
      el.style.willChange = 'transform, opacity, width, height';
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';

      this.applyParticleStyle(el, i, size, opacityFactor, isDark);

      document.body.appendChild(el);
      this.elements.push(el);
      this.positions.push({ x: -100, y: -100 });
    }
  }

  private applyParticleStyle(el: HTMLElement, index: number, size: number, q: number, isDark: boolean): void {
    if (isDark) {
      el.style.mixBlendMode = 'screen';
      el.style.background = `radial-gradient(circle at 30% 30%, rgba(255, 255, 255, ${q * 0.9}), rgba(247, 216, 124, ${q * 0.65}), rgba(229, 184, 75, ${q * 0.38}), rgba(184, 134, 11, ${q * 0.18}), transparent)`;
      el.style.boxShadow = `0 0 ${size * 0.8}px rgba(240, 196, 81, ${q * 0.32}), inset -1px -1px 2px rgba(184, 134, 11, ${q * 0.22}), inset 1px 1px 2px rgba(255, 255, 255, ${q * 0.35})`;
    } else {
      el.style.mixBlendMode = 'normal';
      el.style.background = `radial-gradient(circle at 30% 30%, rgba(23, 23, 23, ${q * 0.82}), rgba(82, 82, 91, ${q * 0.6}), rgba(154, 107, 8, ${q * 0.36}), transparent)`;
      el.style.boxShadow = `0 0 ${size * 0.6}px rgba(154, 107, 8, ${q * 0.22}), inset -1px -1px 2px rgba(23, 23, 23, ${q * 0.18}), inset 1px 1px 2px rgba(255, 255, 255, ${q * 0.28})`;
    }
  }

  private onMouseMove(e: MouseEvent): void {
    this.targetX = e.clientX;
    this.targetY = e.clientY;

    if (!this.isVisible) {
      this.isVisible = true;
      this.elements.forEach(el => el.style.opacity = '1');
      // Snap starting positions on first move
      this.positions.forEach(pos => {
        pos.x = this.targetX;
        pos.y = this.targetY;
      });
    }

    // Check if hovering over clickable elements
    const target = e.target;
    if (target instanceof Element) {
      this.isHoveringClickable = !!target.closest('a, button, [role="button"], input, textarea, select');
    } else {
      this.isHoveringClickable = false;
    }
  }

  private onMouseLeave(): void {
    this.isVisible = false;
    this.elements.forEach(el => el.style.opacity = '0');
  }

  private onMouseEnter(): void {
    this.isVisible = true;
    this.elements.forEach(el => el.style.opacity = '1');
  }

  private startAnimation(): void {
    let lastDark = this.isDarkTheme();

    const loop = () => {
      const currentDark = this.isDarkTheme();
      if (currentDark !== lastDark) {
        lastDark = currentDark;
        for (let i = 0; i < this.numParticles; i++) {
          const size = Math.max(2.2, 8.1 - i * 0.16);
          const q = Math.max(0.035, 0.48 - i * 0.014);
          this.applyParticleStyle(this.elements[i], i, size, q, currentDark);
        }
      }

      for (let i = 0; i < this.numParticles; i++) {
        if (i === 0) {
          // Lead particle follows mouse directly with slight softening
          this.positions[i].x = this.targetX;
          this.positions[i].y = this.targetY;

          // Expand lead particle slightly when hovering over links/buttons
          if (this.isHoveringClickable) {
            this.elements[i].style.width = '12px';
            this.elements[i].style.height = '12px';
          } else {
            this.elements[i].style.width = '8px';
            this.elements[i].style.height = '8px';
          }
        } else {
          // Trailing particles follow preceding particle with physics lerp
          const prev = this.positions[i - 1];
          const curr = this.positions[i];
          const easing = 0.42 + i * 0.012; // Physics stiffness factor

          curr.x += (prev.x - curr.x) * easing;
          curr.y += (prev.y - curr.y) * easing;
        }

        this.elements[i].style.transform = `translate3d(${this.positions[i].x}px, ${this.positions[i].y}px, 0) translate(-50%, -50%)`;
      }

      this.animationFrameId = requestAnimationFrame(loop);
    };

    this.animationFrameId = requestAnimationFrame(loop);
  }
}
