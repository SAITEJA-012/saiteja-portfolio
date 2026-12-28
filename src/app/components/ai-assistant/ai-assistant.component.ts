import { Component, ElementRef, ViewChild, AfterViewChecked, ChangeDetectorRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Floating Trigger Button -->
    <div class="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[150] flex items-center gap-2.5 group/launcher">
      <span
        *ngIf="!isOpen"
        class="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-white dark:bg-[#18181b] border border-[#0a0a0a14] dark:border-[#ffffff14] shadow-md text-[11px] font-medium text-[#171717] dark:text-[#ededed] opacity-0 translate-x-1 pointer-events-none group-hover/launcher:opacity-100 group-hover/launcher:translate-x-0 transition-all duration-150">
        Ask AI
      </span>
      <button
        type="button"
        (click)="toggleChat()"
        [attr.aria-label]="isOpen ? 'Close AI Assistant' : 'Open AI Assistant'"
        [attr.aria-expanded]="isOpen"
        title="Ask AI Assistant"
        class="relative w-12 h-12 rounded-full bg-[#171717] dark:bg-white text-white dark:text-[#171717] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] dark:shadow-[0_12px_30px_-8px_rgba(229,184,75,0.28)] flex items-center justify-center cursor-pointer hover:scale-105 active:scale-90 transition-all duration-150 ease-out border border-[#e5b84b]/40 dark:border-[#9a6b08]/35">

        <!-- Online Indicator -->
        <span
          *ngIf="!isOpen"
          class="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#fafafa] dark:border-[#000000]"
          aria-hidden="true">
          <span class="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60"></span>
        </span>

        <svg
          *ngIf="!isOpen"
          class="w-5 h-5 text-[#e5b84b] dark:text-[#9a6b08] transition-transform duration-200 group-hover/launcher:rotate-12"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true">
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <i *ngIf="isOpen" class="pi pi-times text-sm"></i>
      </button>
    </div>

    <!-- Chat Popover (concentric corners: 22px outer / 12px pad / 10-14px inner, origin-bottom-right) -->
    <div
      *ngIf="isOpen"
      role="dialog"
      aria-label="Saiteja’s AI Assistant"
      class="fixed bottom-[76px] sm:bottom-[82px] right-4 sm:right-6 z-[160] w-[calc(100vw-2rem)] max-w-[392px] h-[min(520px,calc(100dvh-100px))] bg-white dark:bg-[#111113] border border-[#0a0a0a1a] dark:border-[#ffffff1a] rounded-[22px] shadow-[0_24px_64px_-16px_rgba(15,23,42,0.28),0_2px_8px_rgba(15,23,42,0.06)] dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)] flex flex-col overflow-hidden animate-fade-in-up font-sans">

      <!-- Header -->
      <div class="px-4 py-3 bg-[#fafafa] dark:bg-[#161619] border-b border-[#0a0a0a10] dark:border-[#ffffff10] flex items-center justify-between gap-2 shrink-0">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="relative w-8 h-8 rounded-full bg-[#171717] dark:bg-white flex items-center justify-center shrink-0 ring-1 ring-[#e5b84b]/40">
            <svg class="w-4 h-4 text-[#e5b84b] dark:text-[#9a6b08]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
            <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#fafafa] dark:border-[#161619]" aria-hidden="true"></span>
          </div>
          <div class="min-w-0">
            <div class="text-[13px] font-semibold tracking-[-0.01em] text-[#171717] dark:text-[#ededed] truncate">
              Saiteja&rsquo;s AI
            </div>
            <div class="text-[10.5px] text-zinc-500 dark:text-zinc-400 truncate">
              Online &middot; Ask anything or send mail
            </div>
          </div>
        </div>

        <div class="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            (click)="clearChat()"
            aria-label="Clear chat"
            title="Clear chat"
            class="w-8 h-8 rounded-lg text-zinc-400 hover:text-[#9a6b08] dark:hover:text-[#e5b84b] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] active:scale-90 transition-all duration-150 flex items-center justify-center cursor-pointer">
            <i class="pi pi-trash text-[12px]"></i>
          </button>
          <button
            type="button"
            (click)="toggleChat()"
            aria-label="Close chat"
            title="Close (Esc)"
            class="w-8 h-8 rounded-lg text-zinc-400 hover:text-[#171717] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] active:scale-90 transition-all duration-150 flex items-center justify-center cursor-pointer">
            <i class="pi pi-times text-[12px]"></i>
          </button>
        </div>
      </div>

      <!-- Messages Area -->
      <div #scrollContainer class="flex-grow overflow-y-auto px-4 py-3.5 space-y-3 bg-white dark:bg-[#111113]">
        <div
          *ngFor="let msg of messages"
          class="flex flex-col animate-msg-in"
          [ngClass]="msg.sender === 'user' ? 'items-end origin-bottom-right' : 'items-start origin-bottom-left'">
          <div
            class="max-w-[86%] px-3.5 py-2.5 text-[13px] leading-[1.55] break-words"
            [ngClass]="msg.sender === 'user'
              ? 'bg-[#171717] dark:bg-white text-white dark:text-[#171717] rounded-2xl rounded-br-sm shadow-sm'
              : 'bg-[#f4f4f5] dark:bg-[#18181b] text-[#171717] dark:text-[#ededed] rounded-2xl rounded-bl-sm border border-[#0a0a0a0c] dark:border-[#ffffff0f]'">
            <div [innerHTML]="formatMessage(msg.text)"></div>
          </div>
          <span class="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono tabular-nums mt-1 px-1">
            {{ msg.time }}
          </span>
        </div>

        <div *ngIf="isTyping" class="flex items-start animate-msg-in origin-bottom-left" aria-label="Assistant is typing">
          <div class="bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a0c] dark:border-[#ffffff0f] px-3.5 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 bg-[#b8860b] dark:bg-[#e5b84b] rounded-full animate-bounce"></span>
            <span class="w-1.5 h-1.5 bg-[#b8860b] dark:bg-[#e5b84b] rounded-full animate-bounce [animation-delay:0.15s]"></span>
            <span class="w-1.5 h-1.5 bg-[#b8860b] dark:bg-[#e5b84b] rounded-full animate-bounce [animation-delay:0.3s]"></span>
          </div>
        </div>
      </div>

      <!-- Quick Action Chips -->
      <div
        *ngIf="messages.length <= 4 && !isTyping"
        class="px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x whitespace-nowrap border-t border-[#0a0a0a08] dark:border-[#ffffff08] bg-white dark:bg-[#111113] shrink-0">
        <button
          *ngFor="let chip of quickChips"
          type="button"
          (click)="askQuestion(chip.prompt)"
          class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f4f4f5] dark:bg-[#18181b] border border-[#0a0a0a12] dark:border-[#ffffff12] text-[11px] font-medium text-zinc-700 dark:text-zinc-300 hover:border-[#b8860b] hover:text-[#9a6b08] dark:hover:border-[#e5b84b] dark:hover:text-[#e5b84b] active:scale-95 transition-all duration-150 shrink-0 cursor-pointer">
          <i class="pi text-[10px] opacity-75" [ngClass]="chip.icon"></i>
          <span>{{ chip.label }}</span>
        </button>
      </div>

      <!-- Composer Bar (nested radius: 22px popover -> 12px pad -> 14px box) -->
      <div class="p-3 bg-[#fafafa] dark:bg-[#161619] border-t border-[#0a0a0a10] dark:border-[#ffffff10] shrink-0">
        <div class="flex items-end gap-2 bg-white dark:bg-[#111113] border border-[#0a0a0a18] dark:border-[#ffffff18] focus-within:border-[#b8860b] dark:focus-within:border-[#e5b84b] focus-within:ring-2 focus-within:ring-[#e5b84b]/15 rounded-[14px] pl-3.5 pr-1.5 py-1.5 transition-all duration-150">
          <textarea
            #chatInput
            [(ngModel)]="userInput"
            (keydown)="onKeyDown($event)"
            (input)="adjustHeight()"
            rows="1"
            placeholder="Ask about projects, skills, or send mail..."
            class="flex-grow bg-transparent border-none outline-none focus:outline-none text-[#171717] dark:text-[#ededed] placeholder-zinc-400 dark:placeholder-zinc-500 text-base sm:text-[13px] py-1 cursor-text caret-[#b8860b] dark:caret-[#e5b84b] resize-none max-h-24 leading-relaxed font-sans"
          ></textarea>
          <button
            type="button"
            (click)="sendMessage()"
            aria-label="Send message"
            [disabled]="!userInput.trim()"
            class="w-8 h-8 rounded-[10px] bg-[#171717] dark:bg-white text-white dark:text-[#171717] flex items-center justify-center disabled:opacity-25 hover:opacity-85 active:scale-90 transition-all duration-150 shrink-0 cursor-pointer disabled:cursor-not-allowed">
            <i class="pi pi-arrow-up text-[11px] font-bold"></i>
          </button>
        </div>
        <div class="hidden sm:flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-500 font-mono mt-1.5 px-1">
          <span>Enter to send &middot; Shift+Enter newline</span>
          <span>Esc to close</span>
        </div>
      </div>

    </div>
  `
})
export class AiAssistantComponent implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;
  @ViewChild('chatInput') private chatInput?: ElementRef<HTMLTextAreaElement>;

  isOpen = false;
  userInput = '';
  isTyping = false;

  private emailFlowState: 'idle' | 'awaiting_email_and_message' | 'awaiting_message' | 'awaiting_email' = 'idle';
  private senderEmail = '';
  private draftMessage = '';

  quickChips = [
    { label: 'Send Email', icon: 'pi-send', prompt: 'Send mail to Saiteja' },
    { label: 'Projects', icon: 'pi-folder', prompt: 'What are your projects?' },
    { label: 'Skills', icon: 'pi-code', prompt: 'What are his PL/SQL & Java skills?' },
    { label: 'Resume', icon: 'pi-file-pdf', prompt: 'Show me his resume' },
    { label: 'Contact', icon: 'pi-envelope', prompt: 'How can I contact Saiteja?' },
    { label: 'About', icon: 'pi-user', prompt: 'Who is Saiteja?' }
  ];

  private lastMessageCount = 1;

  messages: ChatMessage[] = [
    {
      sender: 'ai',
      text: "Hello! I’m Saiteja’s AI assistant. Ask about his projects, skills, or experience — or tap **Send Email** to message him directly.",
      time: this.getCurrentTime()
    }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen) {
      this.isOpen = false;
      this.cdr.detectChanges();
    }
  }

  ngAfterViewChecked(): void {
    if (this.isOpen && (this.messages.length !== this.lastMessageCount || this.isTyping)) {
      this.lastMessageCount = this.messages.length;
      this.scrollToBottom();
    }
  }

  clearChat(): void {
    this.messages = [
      {
        sender: 'ai',
        text: "Hello! I’m Saiteja’s AI assistant. Ask about his projects, skills, or experience — or tap **Send Email** to message him directly.",
        time: this.getCurrentTime()
      }
    ];
    this.lastMessageCount = 1;
    this.emailFlowState = 'idle';
    this.senderEmail = '';
    this.draftMessage = '';
    this.userInput = '';
    if (this.chatInput) {
      this.chatInput.nativeElement.style.height = 'auto';
    }
    this.cdr.detectChanges();
    setTimeout(() => {
      this.scrollToBottom();
      this.chatInput?.nativeElement?.focus();
    }, 50);
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    this.cdr.detectChanges();
    if (this.isOpen) {
      setTimeout(() => {
        this.scrollToBottom();
        this.chatInput?.nativeElement?.focus();
      }, 50);
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      if (event.shiftKey) {
        // Shift+Enter creates a new line in textarea
        setTimeout(() => this.adjustHeight(), 0);
      } else {
        // Enter without Shift sends the message
        event.preventDefault();
        this.sendMessage();
      }
    }
  }

  adjustHeight(): void {
    if (!this.chatInput) return;
    const el = this.chatInput.nativeElement;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  }

  askQuestion(question: string): void {
    this.userInput = question;
    this.sendMessage();
  }

  async sendMessage(): Promise<void> {
    const text = this.userInput.trim();
    if (!text) return;

    if (text.toLowerCase() === 'clear' || text.toLowerCase() === 'clear chat' || text.toLowerCase() === 'reset') {
      this.clearChat();
      return;
    }

    this.messages.push({
      sender: 'user',
      text: text,
      time: this.getCurrentTime()
    });

    this.userInput = '';
    if (this.chatInput) {
      this.chatInput.nativeElement.style.height = 'auto';
    }
    this.isTyping = true;
    this.cdr.detectChanges();
    this.scrollToBottom();

    try {
      const reply = await this.processUserMessage(text);
      this.messages.push({
        sender: 'ai',
        text: reply,
        time: this.getCurrentTime()
      });
    } catch (err) {
      console.error('Error in AI assistant message:', err);
      this.messages.push({
        sender: 'ai',
        text: "You can reach Saiteja directly at [saitejaa.connect@gmail.com](mailto:saitejaa.connect@gmail.com) or WhatsApp +91 8309229402.",
        time: this.getCurrentTime()
      });
    } finally {
      this.isTyping = false;
      this.cdr.detectChanges();
      this.scrollToBottom();
    }
  }

  private isGeneralKnowledgeQuery(q: string): boolean {
    const s = q.toLowerCase().trim();
    return (
      s === 'contact' ||
      s.includes('contact') ||
      s === 'contact info' ||
      s === 'contact details' ||
      s.includes('how to reach') ||
      s.includes('how can i contact') ||
      s.includes('reach') ||
      s.includes('phone') ||
      s.includes('mobile') ||
      s.includes('whatsapp') ||
      s.includes('address') ||
      s.includes('location') ||
      s.includes('who is') ||
      s.includes('who are') ||
      s.includes('about') ||
      s.includes('owner') ||
      s.includes('project') ||
      s.includes('skill') ||
      s.includes('tech') ||
      s.includes('stack') ||
      s.includes('experience') ||
      s.includes('job') ||
      s.includes('work') ||
      s.includes('shipconsole') ||
      s.includes('resume') ||
      s.includes('cv') ||
      s.includes('education') ||
      s.includes('college') ||
      s.includes('degree') ||
      s === 'hi' ||
      s === 'hello' ||
      s === 'hey' ||
      s === 'help' ||
      s === 'email' ||
      s === 'what is your email' ||
      s === 'what is his email'
    );
  }

  private isEmailDispatchIntent(q: string): boolean {
    const s = q.toLowerCase().trim();
    if (
      s === 'what is his email' || 
      s === 'what is your email' || 
      s === 'his email' || 
      s === 'your email' || 
      s === 'email address' ||
      s === 'email' ||
      s.includes('what is the email') ||
      s === 'contact' ||
      s === 'contact info' ||
      s === 'contact details' ||
      s.includes('how can i contact')
    ) {
      return false;
    }

    return (
      s.includes('send mail') ||
      s.includes('send email') ||
      s.includes('send a mail') ||
      s.includes('send an email') ||
      s.includes('send him an email') ||
      s.includes('send him a mail') ||
      s.includes('send him email') ||
      s.includes('send him mail') ||
      s.includes('drop an email') ||
      s.includes('drop a mail') ||
      s.includes('drop email') ||
      s.includes('drop mail') ||
      s.includes('drop him an email') ||
      s.includes('drop him a mail') ||
      s.includes('drop him email') ||
      s.includes('drop him mail') ||
      s.includes('email him') ||
      s.includes('mail him') ||
      s.includes('write an email') ||
      s.includes('write a mail') ||
      s.includes('write email') ||
      s.includes('write mail') ||
      s.includes('write to him') ||
      s.includes('compose mail') ||
      s.includes('compose email') ||
      s.includes('send message') ||
      s.includes('send a message') ||
      s.includes('send him a message') ||
      s.includes('drop a message') ||
      s.includes('drop him a message') ||
      s.includes('message him') ||
      s.includes('leave a message') ||
      s.includes('leave him a message') ||
      s.includes('forward a message') ||
      s.includes('contact him for me') ||
      s.includes('reach out to him for me') ||
      s === 'mail' ||
      s === 'send mail' ||
      s === 'send email'
    );
  }

  private extractEmail(text: string): string | null {
    const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i);
    return match ? match[0] : null;
  }

  private async sendEmailToSaiteja(senderEmail: string, content: string): Promise<boolean> {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '6280c4f8-71bc-4310-a217-2ba7732141a4',
          from_name: 'Saiteja Portfolio AI Assistant',
          subject: `New Portfolio Message from ${senderEmail}`,
          name: `Portfolio Visitor (${senderEmail})`,
          email: senderEmail,
          replyto: senderEmail,
          message: content
        })
      });
      const data = await res.json().catch(() => ({} as { success?: boolean }));
      return res.ok && !!data.success;
    } catch (e) {
      console.warn('Web3Forms notification notice:', e);
      return false;
    }
  }

  private formatEmailDispatchReply(sent: boolean, email: string, message: string, successBody: string): string {
    if (sent) {
      return successBody;
    }
    return `⚠️ **Couldn't Send Email Right Now**\n\n` +
           `There was a problem delivering your message from **${email}** via the email service. Nothing was lost — your message was:\n` +
           `• "${message}"\n\n` +
           `Please try again shortly or reach Saiteja directly at [saitejaa.connect@gmail.com](mailto:saitejaa.connect@gmail.com) or WhatsApp +91 8309229402.`;
  }

  private async processUserMessage(rawText: string): Promise<string> {
    const text = rawText.trim();
    const q = text.toLowerCase();
    const foundEmail = this.extractEmail(text);

    // Cancel / Exit active email flow or break out if asking a regular question
    if (this.emailFlowState !== 'idle') {
      if (q === 'cancel' || q === 'stop' || q === 'exit' || q === 'nevermind') {
        this.emailFlowState = 'idle';
        this.senderEmail = '';
        this.draftMessage = '';
        return "No problem, email sending canceled! What else can I help you with?";
      }

      // If user asks for contact info or any standard knowledge, exit email flow and show the info immediately!
      if (this.isGeneralKnowledgeQuery(q) && !foundEmail && !this.isEmailDispatchIntent(q)) {
        this.emailFlowState = 'idle';
        this.senderEmail = '';
        this.draftMessage = '';
        return this.generateResponse(q);
      }
    }

    // 1. Handling active Email Dispatch flow
    if (this.emailFlowState === 'awaiting_email_and_message') {
      if (foundEmail) {
        const cleanedMessage = text.replace(foundEmail, '').trim();
        if (cleanedMessage) {
          // User provided both email and message in this turn
          const sent = await this.sendEmailToSaiteja(foundEmail, cleanedMessage);
          this.emailFlowState = 'idle';
          this.senderEmail = '';
          this.draftMessage = '';
          return this.formatEmailDispatchReply(
            sent,
            foundEmail,
            cleanedMessage,
            `✅ **Email Dispatched to Saiteja!**\n\n` +
            `I have sent your message to Saiteja at **saitejaa.connect@gmail.com** on behalf of **${foundEmail}**.\n\n` +
            `• **Your Message:** "${cleanedMessage}"\n` +
            `• **Reply-To:** ${foundEmail}\n\n` +
            `He will review it and reply directly to your email shortly!`
          );
        } else {
          // User provided only the email
          this.senderEmail = foundEmail;
          this.emailFlowState = 'awaiting_message';
          return `Got your email: **${foundEmail}**! 👍\n\n` +
                 `Now, what **message** would you like me to deliver to Saiteja?`;
        }
      } else {
        // User provided the message first
        this.draftMessage = text;
        this.emailFlowState = 'awaiting_email';
        return `Got your message: *" ${text} "* 📝\n\n` +
               `Please share **your email address** so Saiteja can reply to you directly!`;
      }
    }

    if (this.emailFlowState === 'awaiting_message') {
      const email = this.senderEmail;
      const message = text;
      const sent = await this.sendEmailToSaiteja(email, message);
      this.emailFlowState = 'idle';
      this.senderEmail = '';
      this.draftMessage = '';
      return this.formatEmailDispatchReply(
        sent,
        email,
        message,
        `✅ **Email Dispatched to Saiteja!**\n\n` +
        `I have delivered your message to Saiteja at **saitejaa.connect@gmail.com** from **${email}**.\n\n` +
        `• **Your Message:** "${message}"\n` +
        `• **Status:** Successfully sent\n\n` +
        `He will review it and reply directly to **${email}**!`
      );
    }

    if (this.emailFlowState === 'awaiting_email') {
      if (foundEmail) {
        const email = foundEmail;
        const message = this.draftMessage || 'Connection inquiry via Portfolio AI Assistant';
        const sent = await this.sendEmailToSaiteja(email, message);
        this.emailFlowState = 'idle';
        this.senderEmail = '';
        this.draftMessage = '';
        return this.formatEmailDispatchReply(
          sent,
          email,
          message,
          `✅ **Email Dispatched to Saiteja!**\n\n` +
          `I have sent your message to Saiteja at **saitejaa.connect@gmail.com** on behalf of **${email}**.\n\n` +
          `• **Your Message:** "${message}"\n` +
          `• **Reply-To:** ${email}\n\n` +
          `He will review it and reply directly to **${email}** shortly!`
        );
      } else {
        return `I couldn't detect a valid email address. Please share **your email address** (e.g. yourname@domain.com) so Saiteja can get back to you! *(or type 'contact' to view his details)*`;
      }
    }

    // 2. Direct intent to drop/send an email
    if (this.isEmailDispatchIntent(q)) {
      if (foundEmail) {
        const cleanedMessage = text.replace(foundEmail, '').trim();
        const finalMessage = cleanedMessage || 'Direct inquiry via AI Assistant';
        const sent = await this.sendEmailToSaiteja(foundEmail, finalMessage);
        return this.formatEmailDispatchReply(
          sent,
          foundEmail,
          finalMessage,
          `✅ **Email Sent to Saiteja!**\n\n` +
          `I have sent your message to Saiteja at **saitejaa.connect@gmail.com** from **${foundEmail}**.\n\n` +
          `• **Message:** "${finalMessage}"\n\n` +
          `He will reply to your email shortly!`
        );
      } else {
        this.emailFlowState = 'awaiting_email_and_message';
        return `I would be happy to send an email directly to Saiteja for you! ✉️\n\n` +
               `Please share:\n` +
               `1. **Your Email Address** (so he knows where to reply)\n` +
               `2. **Your Message**\n\n` +
               `*(You can reply with both together, or just your email first!)*`;
      }
    }

    // 3. User provides an email address spontaneously
    if (foundEmail && (q.includes('send') || q.includes('hire') || q.includes('contact') || q.includes('connect') || q.includes('message') || q.includes('meet') || q.includes('job') || q.includes('opportunity'))) {
      const cleanedMessage = text.replace(foundEmail, '').trim() || 'Connection request via Portfolio AI Assistant';
      const sent = await this.sendEmailToSaiteja(foundEmail, cleanedMessage);
      return this.formatEmailDispatchReply(
        sent,
        foundEmail,
        cleanedMessage,
        `✅ **Email Dispatched to Saiteja!**\n\n` +
        `I've delivered your message to Saiteja at **saitejaa.connect@gmail.com** from **${foundEmail}**. He will review and reply directly to your inbox!`
      );
    }

    // 4. Default portfolio knowledge routing
    return this.generateResponse(q);
  }

  private scrollToBottom(): void {
    try {
      if (this.scrollContainer && this.scrollContainer.nativeElement) {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }
    } catch (err) {}
  }

  private getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  formatMessage(text: string): string {
    if (!text) return '';
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    return escaped
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, url: string) => {
        if (/^(https?:\/\/|mailto:|assets\/)/i.test(url)) {
          return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-[#9a6b08] dark:text-[#e5b84b] underline underline-offset-2 hover:opacity-80">${label}</a>`;
        }
        return match;
      })
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br/>');
  }

  private generateResponse(query: string): string {
    const q = (query || '').toLowerCase().trim();

    // 1. Greetings
    if (q === 'hi' || q === 'hello' || q === 'hey' || q.startsWith('hi ') || q.startsWith('hello ') || q.includes('good morning') || q.includes('good afternoon') || q.includes('help') || q.includes('what can you do')) {
      return "Hello! 👋 I am Saiteja's portfolio assistant. What would you like to know? You can ask about his **contact details**, **featured projects**, **technical skills**, **ShipConsole experience**, or ask me to **send mail** directly.";
    }

    // 2. Portfolio Owner / Name / Creator / Identity Inquiries
    if (
      q.includes('owner') ||
      q.includes('creator') ||
      q.includes('author') ||
      q.includes('whose portfolio') ||
      q.includes('portfolio owner') ||
      q.includes('owner name') ||
      q.includes('his name') ||
      q.includes('your name') ||
      q.includes('what is the name') ||
      q.includes('what is your name') ||
      q.includes('what is his name') ||
      q === 'name' ||
      q.includes('who built this') ||
      q.includes('who made this') ||
      q.includes('who created this')
    ) {
      return "👤 **Portfolio Owner:**\nThis portfolio belongs to **Saiteja Athmakuri**, an enterprise Database Developer at ShipConsole based in Hyderabad, India.";
    }

    // 3. Specific Single-Field Inquiries (Direct, crisp answers)
    if (q === 'address' || q.includes('address') || q.includes('location') || q.includes('where do you live') || q.includes('where does he live') || q.includes('where are you from') || q.includes('where is he from') || q.includes('which city') || q.includes('where is he based') || q.includes('where are you located')) {
      return "📍 **Location / Address:**\nHyderabad, India (IST)";
    }

    if (q === 'email' || q === 'what is his email' || q === 'what is your email' || q.includes('email address') || q.includes('his email') || q.includes('your email')) {
      return "✉️ **Email Address:**\n[saitejaa.connect@gmail.com](mailto:saitejaa.connect@gmail.com)";
    }

    if (q === 'phone' || q === 'whatsapp' || q.includes('phone number') || q.includes('mobile') || q.includes('whatsapp number') || q.includes('contact number')) {
      return "📱 **Phone / WhatsApp:**\n+91 8309229402";
    }

    if (q === 'linkedin' || q.includes('linkedin profile') || q.includes('linkedin url') || q.includes('linkedin link')) {
      return "💼 **LinkedIn Profile:**\n[linkedin.com/in/saitejaathmakuri](https://linkedin.com/in/saitejaathmakuri/)";
    }

    if (q === 'github' || q.includes('github profile') || q.includes('github url') || q.includes('github link') || q.includes('git profile') || q.includes('repositories')) {
      return "🐙 **GitHub Profile:**\n[github.com/SAITEJA-012](https://github.com/SAITEJA-012)";
    }

    // 3. General Contact / Reach Out / Hire
    if (q.includes('contact') || q.includes('reach') || q.includes('hire') || q.includes('touch') || q.includes('connect')) {
      return "📬 **Contact Details for Saiteja Athmakuri:**\n\n" +
             "• **Email:** [saitejaa.connect@gmail.com](mailto:saitejaa.connect@gmail.com)\n" +
             "• **Phone / WhatsApp:** +91 8309229402\n" +
             "• **LinkedIn:** [linkedin.com/in/saitejaathmakuri](https://linkedin.com/in/saitejaathmakuri/)\n" +
             "• **GitHub:** [github.com/SAITEJA-012](https://github.com/SAITEJA-012)\n" +
             "• **Location:** Hyderabad, India (IST)\n\n" +
             "💡 *Want me to send him an email directly? Just say 'Send mail' and I will deliver your note!*";
    }

    // 3. Resume / CV
    if (q.includes('resume') || q.includes('cv') || q.includes('pdf') || q.includes('download')) {
      return "📄 **Saiteja's Resume:**\n\n" +
             "You can view or download his official resume directly here: [Saiteja_Database_Developer.pdf](assets/Saiteja_Database_Developer.pdf).\n" +
             "You can also use the **Resume** button at the top right of the page or in the Contact section.";
    }

    // 5. Projects / Selected Work / Research / Specific projects
    if (q.includes('project') || q.includes('apps') || q.includes('pennypath') || q.includes('expense') || q.includes('tracker') || q.includes('food') || q.includes('traffic') || q.includes('yolo') || q.includes('spam') || q.includes('portfolio') || q.includes('research') || q.includes('icmdri') || q.includes('what has he built') || q.includes('what did he build') || (q.includes('work') && !q.includes('where does he work') && !q.includes('shipconsole'))) {
      return "🚀 **Saiteja's Featured Projects:**\n\n" +
             "1. **PennyPath - Expense Tracker *(In Development)*:** Personal finance & budgeting app currently under active development for tracking daily expenses and spending categories.\n" +
             "2. **Developer Portfolio & AI Assistant (v2.0):** Angular 21, Tailwind CSS, Canvas physics, Web3Forms terminal & conversational AI assistant (Live at [saitejaa.in](https://saitejaa.in/)).\n" +
             "3. **Food AI & Calorie Estimation:** Published research at ICMDRI (Top 15% innovation) with MobileNetV2 (92% accuracy).\n" +
             "4. **Real-Time Traffic Surveillance:** YOLOv7 vehicle tracking pipeline with 96% detection mAP and multithreading.\n" +
             "5. **Intelligent Spam Classifier:** Machine Learning NLP pipeline with TF-IDF and ensemble classifiers (98.4% precision).";
    }

    // 5. Skills / Tech Stack / Database / Backend
    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('sql') || q.includes('pl/sql') || q.includes('plsql') || q.includes('java') || q.includes('spring') || q.includes('aws') || q.includes('docker') || q.includes('database') || q.includes('python') || q.includes('language') || q.includes('toolkit')) {
      return "🛠️ **Technical Core Skills:**\n\n" +
             "• **Database Engineering:** Oracle PL/SQL, Stored Procedures, Cursors, Query Performance Tuning, MySQL, JDBC\n" +
             "• **Backend Development:** Java 17+, Spring Boot, Hibernate JPA, RESTful Microservices, OOP\n" +
             "• **Cloud & DevOps:** AWS (RDS, EC2), Docker Containers, Git & GitHub, Linux\n" +
             "• **Frontend & AI:** Angular, TypeScript, Tailwind CSS, Python, TensorFlow, OpenCV";
    }

    // 6. Experience / ShipConsole / Internship / Job / Career
    if (q.includes('experience') || q.includes('shipconsole') || q.includes('job') || q.includes('intern') || q.includes('company') || q.includes('role') || q.includes('work') || q.includes('qspiders') || q.includes('techoctanet') || q.includes('career')) {
      return "💼 **Professional Experience:**\n\n" +
             "• **Database Developer at ShipConsole** (Feb 2026 – Present, Hyderabad):\n" +
             "  Leading Oracle ERP database operations, writing robust PL/SQL packages, and executing zero-downtime AWS RDS cloud migrations.\n" +
             "• **Software Engineering Intern at ShipConsole** (Nov 2025 – Jan 2026):\n" +
             "  Built optimized SQL procedures and earned a full-time conversion offer.\n" +
             "• **Java Full Stack Trainee at QSpiders** (Feb 2025 – Oct 2025):\n" +
             "  Intensive training in Java 17, Spring Boot, MySQL, and full-stack architecture.\n" +
             "• **Web Development Intern at TechOctaNet Services** (May 2024, Remote):\n" +
             "  Developed responsive user interfaces using HTML5, CSS3, and JavaScript.";
    }

    // 7. Education / Degree / College / Certifications
    if (q.includes('edu') || q.includes('degree') || q.includes('college') || q.includes('btech') || q.includes('b.tech') || q.includes('siddhartha') || q.includes('cert') || q.includes('study') || q.includes('studied') || q.includes('graduate')) {
      return "🎓 **Education & Certifications:**\n\n" +
             "• **B.Tech in Computer Science (AI & ML):** Siddhartha Institute of Engineering & Technology, Hyderabad (2021 – 2025, 8.5 CGPA).\n" +
             "• **Certifications:** AWS Cloud Essentials, IBM SkillsBuild AI, Great Learning Java, ServiceNow Micro-Certification, Oracle SQL Fundamentals.";
    }

    // 8. Identity / Bio / Who is Saiteja (only specific questions about his identity/overview)
    if (q.includes('who') || q.includes('about') || q.includes('bio') || q.includes('introduce') || q.includes('profile') || q === 'saiteja' || q.includes('tell me about')) {
      return "👤 **Saiteja Athmakuri** is an enterprise Database Developer at ShipConsole based in Hyderabad, India.\n\n" +
             "• **Specialization:** Oracle PL/SQL, Zero-Downtime AWS RDS Migrations, and Java Spring Boot Backends.\n" +
             "• **Current Role:** Database Developer at ShipConsole (Feb 2026 – Present).\n" +
             "• **Research:** Published deep learning research at ICMDRI (Food AI Calorie Estimation, 92% Accuracy).\n" +
             "• **Education:** B.Tech in CSE (AI & ML) from Siddhartha Institute of Engineering & Technology (2025).";
    }

    // 9. Fallback
    return "💡 **Saiteja Athmakuri Portfolio Assistant:**\n\n" +
           "I can answer questions about:\n" +
           "• **Contact:** *'How can I contact Saiteja?'*\n" +
           "• **Send Email:** *'Send mail to Saiteja'*\n" +
           "• **Projects:** *'What are his featured projects?'*\n" +
           "• **Skills:** *'What are his PL/SQL and Java skills?'*\n" +
           "• **Experience:** *'Where does he work?'*\n" +
           "• **Resume:** *'Show me his resume'*";
  }
}
