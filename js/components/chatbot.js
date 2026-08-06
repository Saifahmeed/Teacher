/* ===================================
   CHATBOT.JS — Support Chatbot
   منصة المعلم
   =================================== */

class Chatbot {
  constructor() {
    this.student = DB ? DB.getStudent(DB.currentStudent) : { firstName: 'الطالب' };
    this.isOpen = false;
    this.messages = [];
    this.init();
  }

  init() {
    this.createWidget();
    this.addGreeting();
  }

  createWidget() {
    // Floating bubble
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble-btn';
    bubble.id = 'chatBubble';
    bubble.setAttribute('aria-label', 'فتح الدعم');
    bubble.innerHTML = `
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    `;
    bubble.addEventListener('click', () => this.toggle());

    // Chat panel
    const panel = document.createElement('div');
    panel.className = 'chat-panel';
    panel.id = 'chatPanel';
    panel.innerHTML = `
      <div class="chat-panel-header">
        <div class="ai-icon" style="width:32px;height:32px;font-size:16px;flex-shrink:0;">🤖</div>
        <div>
          <div class="chat-panel-title">مساعد المنصة</div>
          <div class="chat-panel-sub">● متصل الآن</div>
        </div>
        <button onclick="Chatbot.close()" style="margin-right:auto;background:rgba(255,255,255,0.2);border:none;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:white;flex-shrink:0;">
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="chat-messages" id="chatMessages"></div>
      <div class="chat-quick-replies" id="chatQuickReplies">
        <div class="chat-quick-reply" onclick="Chatbot.sendQuick('مشكلة في الدفع')">مشكلة في الدفع</div>
        <div class="chat-quick-reply" onclick="Chatbot.sendQuick('لا أستطيع مشاهدة الفيديو')">مشكلة في الفيديو</div>
        <div class="chat-quick-reply" onclick="Chatbot.sendQuick('سؤال عن الاختبار')">سؤال عن الاختبار</div>
        <div class="chat-quick-reply" onclick="Chatbot.sendQuick('التواصل مع المعلم')">التواصل مع المعلم</div>
      </div>
      <div class="chat-input-area">
        <input type="text" class="chat-input" id="chatInput" placeholder="اكتب رسالتك..." />
        <button class="btn btn-primary btn-icon btn-sm" onclick="Chatbot.sendInput()">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" style="transform:scaleX(-1)"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
    `;

    document.body.appendChild(bubble);
    document.body.appendChild(panel);

    this.panel = panel;
    this.messagesEl = panel.querySelector('#chatMessages');

    // Enter key
    panel.querySelector('#chatInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendInput();
    });
  }

  addGreeting() {
    const name = this.student?.firstName || 'طالبنا العزيز';
    setTimeout(() => {
      this.addBotMessage(`مرحباً ${name}! 😊 كيف يمكنني مساعدتك اليوم؟`);
    }, 500);
  }

  addBotMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.innerHTML = `
      <div class="avatar-placeholder xs" style="background:var(--gradient-primary);flex-shrink:0;">🤖</div>
      <div class="chat-msg-bubble">${text}</div>
    `;
    this.messagesEl.appendChild(msg);
    this.scrollToBottom();
    this.messages.push({ role: 'bot', text });
  }

  addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg user';
    msg.innerHTML = `<div class="chat-msg-bubble">${text}</div>`;
    this.messagesEl.appendChild(msg);
    this.scrollToBottom();
    this.messages.push({ role: 'user', text });
  }

  showTyping() {
    const typing = document.createElement('div');
    typing.className = 'chat-typing';
    typing.id = 'chatTyping';
    typing.innerHTML = `
      <div class="chat-typing-dot"></div>
      <div class="chat-typing-dot"></div>
      <div class="chat-typing-dot"></div>
    `;
    this.messagesEl.appendChild(typing);
    this.scrollToBottom();
  }

  removeTyping() {
    const typing = document.getElementById('chatTyping');
    if (typing) typing.remove();
  }

  respond(userMsg) {
    this.showTyping();
    const responses = {
      'مشكلة في الدفع': 'يسعدني مساعدتك في مسألة الدفع 💳 يمكنك التحقق من صلاحية بطاقتك والتأكد من إدخال البيانات بشكل صحيح. إذا استمرت المشكلة سأوصلك بالدعم البشري.',
      'لا أستطيع مشاهدة الفيديو': 'لحل مشكلة الفيديو، جرّب: ١- تحديث الصفحة، ٢- مسح ذاكرة التخزين المؤقت، ٣- استخدام متصفح آخر. هل تستمر المشكلة؟',
      'سؤال عن الاختبار': 'بكل سرور! ما هو سؤالك عن الاختبار؟ يمكنني مساعدتك في معرفة موعد الاختبار أو تفاصيله.',
      'التواصل مع المعلم': 'يمكنك التواصل مع معلمك مباشرة عبر قسم الرسائل في المنصة، أو يمكنني إرسال طلب تواصل نيابةً عنك.',
    };

    const lower = userMsg.toLowerCase();
    let reply = 'شكراً على رسالتك! سأقوم بتوجيه سؤالك لفريق الدعم وسيتواصلون معك في أقرب وقت 🙏';

    for (const [key, val] of Object.entries(responses)) {
      if (userMsg.includes(key)) {
        reply = val;
        break;
      }
    }

    setTimeout(() => {
      this.removeTyping();
      this.addBotMessage(reply);
    }, 1500);
  }

  sendInput() {
    const input = document.getElementById('chatInput');
    const text = input?.value?.trim();
    if (!text) return;
    this.addUserMessage(text);
    input.value = '';
    this.respond(text);
  }

  sendQuick(text) {
    this.addUserMessage(text);
    this.respond(text);
    // Hide quick replies after use
    const qr = document.getElementById('chatQuickReplies');
    if (qr) qr.style.display = 'none';
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.panel.classList.add('open');
  }

  close() {
    this.isOpen = false;
    this.panel.classList.remove('open');
  }

  scrollToBottom() {
    if (this.messagesEl) {
      this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
    }
  }
}

/* Initialize chatbot on student pages */
document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.portal === 'student' || document.querySelector('[data-chatbot]')) {
    if (typeof DB !== 'undefined') {
      window.Chatbot = new Chatbot();
    }
  }
});
