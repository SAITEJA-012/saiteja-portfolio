import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="py-12 md:py-[4.5rem] border-t border-[#0a0a0a14] dark:border-[#ffffff14] relative">
      <div class="w-full px-5 sm:px-8 lg:px-12 xl:px-16">

        <!-- Section Header -->
        <div class="mb-7 scroll-reveal">
          <h2 class="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] leading-[1.08] text-[#171717] dark:text-[#ededed]">
            Get In <span class="editorial-italic font-normal text-4xl sm:text-5xl">Touch</span>
          </h2>
        </div>

        <!-- 2-Column Editorial & Terminal Contact Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">

          <!-- Left Column: Headline, Copy & Monospace Direct Contact Details -->
          <div class="space-y-6 scroll-reveal stagger-1">
            <div class="flex items-center gap-2.5 text-sm font-mono text-[#9a6b08] dark:text-[#e5b84b]">
              <span class="tracking-[-2px] select-none">&mdash;&mdash;</span>
              <span>Contact</span>
            </div>

            <h3 class="text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-[#f8fafc] leading-[1.2]">
              Let&rsquo;s build something<br class="hidden sm:block" /> amazing together.
            </h3>

            <p class="text-sm sm:text-[15px] text-zinc-600 dark:text-[#94a3b8] leading-relaxed max-w-lg">
              I&rsquo;m always open to discussing enterprise database engineering, zero-downtime cloud migrations, full-stack opportunities, or interesting engineering problems. Feel free to drop a message in the terminal &mdash; my inbox is always open.
            </p>

            <!-- Monospace Contact Spec Block -->
            <div class="space-y-3 pt-2 font-mono text-xs sm:text-[13px]">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="text-[#9a6b08] dark:text-[#e5b84b] font-semibold">EMAIL:</span>
                <a href="mailto:saitejaa.connect@gmail.com"
                   class="text-[#171717] dark:text-[#f8fafc] hover:text-[#9a6b08] dark:hover:text-[#e5b84b] transition-colors">
                  saitejaa.connect&#64;gmail.com
                </a>
                <button
                  type="button"
                  (click)="copyEmail()"
                  [attr.aria-label]="copied ? 'Email copied' : 'Copy email'"
                  [title]="copied ? 'Copied!' : 'Copy email'"
                  class="p-1.5 rounded-md border border-[#0a0a0a1f] dark:border-[#1e293b] hover:border-[#e5b84b] text-zinc-600 dark:text-zinc-300 active:scale-90 transition-all duration-150 inline-flex items-center justify-center cursor-pointer"
                >
                  <i class="pi text-[11px]" [ngClass]="copied ? 'pi-check text-emerald-500' : 'pi-copy'"></i>
                </button>
              </div>

              <div class="flex flex-wrap items-center gap-2.5">
                <span class="text-[#9a6b08] dark:text-[#e5b84b] font-semibold">RESUME:</span>
                <a
                  href="assets/Saiteja_Database_Developer.pdf"
                  download="Saiteja_Database_Developer.pdf"
                  aria-label="Download Resume"
                  title="Download Resume"
                  class="px-2.5 py-1 rounded-md border border-[#0a0a0a1f] dark:border-[#1e293b] hover:border-[#e5b84b] text-[#171717] dark:text-[#f8fafc] transition-colors inline-flex items-center gap-1.5 text-xs cursor-pointer"
                >
                  <i class="pi pi-download text-[10px] text-[#9a6b08] dark:text-[#e5b84b]"></i>
                  <span>Download</span>
                </a>
              </div>

              <div class="flex flex-wrap items-center gap-2.5">
                <span class="text-[#9a6b08] dark:text-[#e5b84b] font-semibold">LOCATION:</span>
                <span class="text-zinc-700 dark:text-[#cbd5e1]">Hyderabad, India &bull; IST</span>
              </div>
            </div>
          </div>

          <!-- Right Column: macOS Terminal Contact Form (message_payload.sh) -->
          <div class="scroll-reveal stagger-2">
            <div class="rounded-xl overflow-hidden border border-zinc-800 dark:border-[#1e293b] bg-[#000000] shadow-[0_20px_56px_-16px_rgba(15,23,42,0.28),0_2px_6px_rgba(15,23,42,0.08)] dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.8)]">

              <!-- Terminal Titlebar -->
              <div class="relative flex items-center px-4 py-3 bg-[#0f172a] border-b border-[#1e293b]">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                  <span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                  <span class="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                </div>
                <span class="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] sm:text-xs text-[#94a3b8] tracking-wide">
                  message_payload.sh
                </span>
              </div>

              <!-- Terminal Body -->
              <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="p-6 sm:p-8 font-mono text-xs sm:text-[13px] space-y-6">

                <!-- Init Command Prompt -->
                <div class="flex flex-wrap items-center gap-x-2 text-xs sm:text-[13px]">
                  <span class="text-[#e5b84b]">guest&#64;saiteja:~$</span>
                  <span class="text-[#f8fafc]">sudo init contact --form</span>
                </div>

                <!-- NAME Input (label ABOVE vertical line) -->
                <div>
                  <label for="term-name" class="block text-[11px] tracking-[0.12em] text-[#e5b84b] uppercase mb-2">
                    NAME:
                  </label>
                  <div class="border-l-2 border-[#334155] focus-within:border-[#e5b84b] pl-3.5 py-1.5 transition-colors">
                    <input
                      id="term-name"
                      name="name"
                      type="text"
                      required
                      [(ngModel)]="formData.name"
                      placeholder="Enter your name..."
                      class="w-full bg-transparent border-none outline-none text-[#f8fafc] placeholder-[#64748b] text-base sm:text-sm caret-[#e5b84b]"
                    />
                  </div>
                </div>

                <!-- EMAIL Input (label ABOVE vertical line) -->
                <div>
                  <label for="term-email" class="block text-[11px] tracking-[0.12em] text-[#e5b84b] uppercase mb-2">
                    EMAIL:
                  </label>
                  <div class="border-l-2 border-[#334155] focus-within:border-[#e5b84b] pl-3.5 py-1.5 transition-colors">
                    <input
                      id="term-email"
                      name="email"
                      type="email"
                      required
                      [(ngModel)]="formData.email"
                      placeholder="your@email.com"
                      class="w-full bg-transparent border-none outline-none text-[#f8fafc] placeholder-[#64748b] text-base sm:text-sm caret-[#e5b84b]"
                    />
                  </div>
                </div>

                <!-- MESSAGE Textarea (label ABOVE vertical line) -->
                <div>
                  <label for="term-message" class="block text-[11px] tracking-[0.12em] text-[#e5b84b] uppercase mb-2">
                    MESSAGE:
                  </label>
                  <div class="border-l-2 border-[#334155] focus-within:border-[#e5b84b] pl-3.5 py-1.5 transition-colors">
                    <textarea
                      id="term-message"
                      name="message"
                      rows="5"
                      required
                      [(ngModel)]="formData.message"
                      placeholder="Type your message here..."
                      class="w-full bg-transparent border-none outline-none text-[#f8fafc] placeholder-[#64748b] text-base sm:text-sm caret-[#e5b84b] resize-none leading-relaxed"
                    ></textarea>
                  </div>
                </div>

                <!-- Live Status Comment -->
                <div class="text-xs pt-1"
                     aria-live="polite"
                     [ngClass]="{
                       'text-[#f8fafc]': status === 'idle',
                       'text-[#facc15]': status === 'sending',
                       'text-[#4ade80]': status === 'success',
                       'text-[#fb7185]': status === 'error'
                     }">
                  {{ statusMessage }}
                </div>

                <!-- Full-Width Submit Button -->
                <div class="pt-1">
                  <button
                    type="submit"
                    [disabled]="status === 'sending'"
                    class="w-full px-6 py-3 rounded border border-[#e5b84b] text-[#e5b84b] font-mono text-xs tracking-[0.14em] uppercase bg-transparent hover:bg-[#e5b84b]/10 hover:shadow-[0_0_15px_rgba(229,184,75,0.28)] active:scale-[0.99] disabled:border-[#334155] disabled:text-[#64748b] disabled:bg-[#0f172a] disabled:cursor-not-allowed transition-all duration-150 ease-out cursor-pointer"
                  >
                    {{ status === 'sending' ? '[ PUSHING... ]' : '[ COMMIT & PUSH ]' }}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  copied = false;
  status: 'idle' | 'sending' | 'success' | 'error' = 'idle';
  statusMessage = '/* Ready to deploy your message. */';

  formData = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private cdr: ChangeDetectorRef) { }

  copyEmail(): void {
    const email = 'saitejaa.connect@gmail.com';
    const markCopied = () => {
      this.copied = true;
      this.cdr.detectChanges();
      setTimeout(() => {
        this.copied = false;
        this.cdr.detectChanges();
      }, 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email)
        .then(markCopied)
        .catch(() => this.fallbackCopyText(email, markCopied));
    } else {
      this.fallbackCopyText(email, markCopied);
    }
  }

  private fallbackCopyText(text: string, onSuccess: () => void): void {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) onSuccess();
    } catch (err) {
      console.warn('Copy email fallback failed:', err);
    }
  }

  async onSubmit(): Promise<void> {
    const name = this.formData.name.trim();
    const email = this.formData.email.trim();
    const message = this.formData.message.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      this.status = 'error';
      this.statusMessage = '/* Error: Please fill in NAME, EMAIL, and MESSAGE before pushing. */';
      this.cdr.detectChanges();
      return;
    }

    if (!emailRegex.test(email)) {
      this.status = 'error';
      this.statusMessage = '/* Error: Please enter a valid email address. */';
      this.cdr.detectChanges();
      return;
    }

    this.status = 'sending';
    this.statusMessage = '/* Pushing payload to saitejaa.connect@gmail.com... */';
    this.cdr.detectChanges();

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '6280c4f8-71bc-4310-a217-2ba7732141a4',
          from_name: 'Saiteja Portfolio Terminal',
          subject: `New Terminal Message from ${name}`,
          name,
          email,
          replyto: email,
          message
        })
      });

      const data = await res.json().catch(() => ({} as { success?: boolean; message?: string }));

      if (res.ok && data.success) {
        this.status = 'success';
        this.statusMessage = '/* 200 OK — Message delivered to saitejaa.connect@gmail.com! */';
        this.formData = { name: '', email: '', message: '' };
      } else {
        this.status = 'error';
        this.statusMessage = data.message
          ? `/* Error (${res.status}): ${data.message} */`
          : `/* Server error (${res.status}) — please email saitejaa.connect@gmail.com directly. */`;
      }
    } catch (err) {
      console.error('Contact form network error:', err);
      this.status = 'error';
      this.statusMessage = '/* Network error — please email saitejaa.connect@gmail.com directly. */';
    } finally {
      this.cdr.detectChanges();
    }
  }
}
