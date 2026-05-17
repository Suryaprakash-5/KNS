/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — CHATBOT.JS
   AI Assistant Floating Chatbot
   ══════════════════════════════════════ */

'use strict';

(function initChatbot() {
  /* ── Inject HTML ── */
  const html = `
    <div id="chatbot-btn" class="chatbot-btn" aria-label="Chat with KNS AI">
      <div class="chatbot-btn-icon">🤖</div>
      <div class="chatbot-pulse"></div>
    </div>

    <div id="chatbot-window" class="chatbot-window" style="display:none">
      <div class="chatbot-header">
        <div class="chatbot-avatar">👨‍🍳</div>
        <div class="chatbot-title-wrap">
          <span class="chatbot-title">KNS AI Assistant</span>
          <span class="chatbot-status">● Online</span>
        </div>
        <button class="chatbot-close" id="chatbot-close">✕</button>
      </div>
      <div class="chatbot-messages" id="chatbot-messages">
        <div class="chat-msg bot">
          <span class="chat-bubble">👋 Welcome to KNS! I can help you with our menu, recommendations, or reservation. What would you like?</span>
        </div>
      </div>
      <div class="chatbot-suggestions" id="chatbot-suggestions">
        <button class="chat-suggestion" data-query="recommend">🍽️ Recommend a dish</button>
        <button class="chat-suggestion" data-query="bestseller">🏆 Bestsellers</button>
        <button class="chat-suggestion" data-query="veg">🌿 Veg options</button>
        <button class="chat-suggestion" data-query="delivery">🛵 Delivery info</button>
      </div>
      <div class="chatbot-input-wrap">
        <input type="text" id="chatbot-input" placeholder="Ask anything about our menu…" autocomplete="off" />
        <button id="chatbot-send">➤</button>
      </div>
    </div>
  `;

  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);

  /* ── Inject styles ── */
  const style = document.createElement('style');
  style.textContent = `
    .chatbot-btn {
      position: fixed; bottom: 2rem; right: 2rem; z-index: 7000;
      width: 60px; height: 60px; border-radius: 50%;
      background: linear-gradient(135deg, var(--gold-dark), var(--gold));
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; box-shadow: 0 8px 30px rgba(201,168,76,0.5);
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
      border: none;
    }
    .chatbot-btn:hover { transform: scale(1.12); }
    .chatbot-btn-icon { font-size: 1.5rem; }
    .chatbot-pulse {
      position: absolute; inset: -4px; border-radius: 50%;
      border: 2px solid rgba(201,168,76,0.4);
      animation: chatPulse 2s ease infinite;
    }
    @keyframes chatPulse {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.4); opacity: 0; }
    }
    .chatbot-window {
      position: fixed; bottom: 5.5rem; right: 2rem; z-index: 7001;
      width: min(360px, calc(100vw - 2rem));
      background: var(--black-2);
      border: 1px solid var(--gold-dark);
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(201,168,76,0.1);
      display: flex; flex-direction: column; overflow: hidden;
      animation: chatSlideIn 0.35s cubic-bezier(0.34,1.56,0.64,1);
      max-height: 520px;
    }
    @keyframes chatSlideIn {
      from { opacity: 0; transform: scale(0.85) translateY(20px); transform-origin: bottom right; }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }
    .chatbot-header {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 1rem 1.25rem;
      background: linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.05));
      border-bottom: 1px solid rgba(201,168,76,0.15);
    }
    .chatbot-avatar {
      width: 38px; height: 38px; border-radius: 50%;
      background: linear-gradient(135deg, var(--gold-dark), var(--gold));
      display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
    }
    .chatbot-title-wrap { flex: 1; }
    .chatbot-title { display: block; font-weight: 700; font-size: 0.9rem; color: var(--white); }
    .chatbot-status { font-size: 0.7rem; color: #4ade80; font-weight: 600; }
    .chatbot-close {
      width: 28px; height: 28px; border-radius: 50%; background: var(--white-05);
      color: var(--white-50); border: none; cursor: pointer; font-size: 0.8rem;
      transition: var(--transition);
    }
    .chatbot-close:hover { background: var(--white-10); color: var(--white); }
    .chatbot-messages {
      flex: 1; overflow-y: auto; padding: 1rem; display: flex;
      flex-direction: column; gap: 0.6rem; max-height: 260px;
    }
    .chat-msg { display: flex; }
    .chat-msg.bot  { justify-content: flex-start; }
    .chat-msg.user { justify-content: flex-end; }
    .chat-bubble {
      max-width: 80%; padding: 0.65rem 1rem; border-radius: 14px;
      font-size: 0.85rem; line-height: 1.5;
    }
    .chat-msg.bot  .chat-bubble {
      background: var(--black-3); color: var(--white-90);
      border: 1px solid var(--white-05); border-bottom-left-radius: 4px;
    }
    .chat-msg.user .chat-bubble {
      background: linear-gradient(135deg, var(--gold-dark), var(--gold));
      color: var(--black); font-weight: 600; border-bottom-right-radius: 4px;
    }
    .chat-typing span {
      display: inline-block; width: 7px; height: 7px; border-radius: 50%;
      background: var(--gold); margin: 0 2px;
      animation: typingDot 1.2s ease infinite;
    }
    .chat-typing span:nth-child(2) { animation-delay: 0.2s; }
    .chat-typing span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes typingDot {
      0%,60%,100% { transform: translateY(0); opacity: 0.4; }
      30% { transform: translateY(-6px); opacity: 1; }
    }
    .chatbot-suggestions {
      display: flex; flex-wrap: wrap; gap: 0.4rem; padding: 0 1rem 0.75rem;
    }
    .chat-suggestion {
      padding: 5px 12px; border-radius: 100px;
      background: var(--black-3); border: 1px solid var(--white-10);
      color: var(--white-70); font-size: 0.75rem; font-weight: 600;
      cursor: pointer; transition: var(--transition);
    }
    .chat-suggestion:hover {
      background: rgba(201,168,76,0.15); border-color: var(--gold-dark); color: var(--gold);
    }
    .chatbot-input-wrap {
      display: flex; gap: 0; border-top: 1px solid var(--white-05);
    }
    #chatbot-input {
      flex: 1; background: transparent; border: none; outline: none;
      color: var(--white); font-size: 0.875rem; padding: 0.875rem 1rem;
      font-family: var(--ff-sans);
    }
    #chatbot-input::placeholder { color: var(--white-30); }
    #chatbot-send {
      padding: 0 1.25rem; background: var(--gold-dark); color: var(--black);
      border: none; font-size: 1rem; cursor: pointer; transition: var(--transition);
      font-weight: 700;
    }
    #chatbot-send:hover { background: var(--gold); }
  `;
  document.head.appendChild(style);

  /* ── Refs ── */
  const chatBtn    = document.getElementById('chatbot-btn');
  const chatWindow = document.getElementById('chatbot-window');
  const chatClose  = document.getElementById('chatbot-close');
  const chatInput  = document.getElementById('chatbot-input');
  const chatSend   = document.getElementById('chatbot-send');
  const chatMsgs   = document.getElementById('chatbot-messages');
  const suggestions = document.getElementById('chatbot-suggestions');

  /* ── Toggle ── */
  chatBtn.addEventListener('click', () => {
    const isOpen = chatWindow.style.display !== 'none';
    chatWindow.style.display = isOpen ? 'none' : 'flex';
    if (!isOpen) chatInput.focus();
  });

  chatClose.addEventListener('click', () => { chatWindow.style.display = 'none'; });

  /* ── Suggestions ── */
  document.querySelectorAll('.chat-suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
      handleQuery(btn.dataset.query);
    });
  });

  /* ── Send ── */
  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

  function sendMessage() {
    const val = chatInput.value.trim();
    if (!val) return;
    addMessage(val, 'user');
    chatInput.value = '';
    handleQuery(val.toLowerCase());
  }

  /* ── Responses ── */
  const RESPONSES = {
    recommend: `🍽️ I'd recommend our <strong>Dum Pukht Biryani</strong> (₹680) — a sealed-vessel slow-cook with aged basmati and saffron! Also try the <strong>Belgian Chocolate Lava</strong> (₹380) for dessert. Both are absolute crowd favourites!`,
    bestseller: `🏆 Our top bestsellers right now:\n• Gilafi Seekh Kebab ₹480\n• Butter Chicken Supreme ₹520\n• Dum Pukht Biryani ₹680\n• Gulab Jamun Cheesecake ₹320\n\nAll prepared fresh daily!`,
    veg: `🌿 Great veg choices:\n• Paneer Tikka Royal ₹380\n• Dal Makhani Black ₹320\n• Vegetable Dum Biryani ₹420\n• Gulab Jamun Cheesecake ₹320\n• Mango Lassi Gold ₹160`,
    delivery: `🛵 We deliver within 30–45 minutes. Delivery charge is ₹49. Free delivery on orders above ₹599. Track your order in real time after placing it!`,
    hours: `🕐 We're open daily from 11:00 AM to 11:30 PM. You can dine-in, order for home delivery, or pick up. Reserve your table online!`,
    reserve: `📅 To reserve a table, scroll down to our Contact section and fill the reservation form. We'll confirm within minutes! Call us at +91 98765 43210.`,
    payment: `💳 We accept UPI / GPay, Credit & Debit Cards, Net Banking, Wallets, and Cash on Delivery. All payments are 100% secure.`,
    spicy: `🌶️ For spicy lovers: try our Prawn Koliwada (₹620) or Kachi Gosht Biryani (₹780). Both pack serious heat and flavour!`,
    default: `😊 I'm here to help! Ask me about our menu, bestsellers, delivery, timings, or reservations. Type your question below!`
  };

  function handleQuery(query) {
    showTyping();
    const delay = 900 + Math.random() * 600;

    setTimeout(() => {
      removeTyping();
      let response = RESPONSES.default;

      if (/recommend|suggest|special/i.test(query))          response = RESPONSES.recommend;
      else if (/bestseller|popular|top|famous/i.test(query)) response = RESPONSES.bestseller;
      else if (/veg|vegetar/i.test(query))                   response = RESPONSES.veg;
      else if (/deliver|fast|quick|ship/i.test(query))       response = RESPONSES.delivery;
      else if (/hour|time|open|close/i.test(query))          response = RESPONSES.hours;
      else if (/reserv|book|table/i.test(query))             response = RESPONSES.reserve;
      else if (/pay|upi|cash|card/i.test(query))             response = RESPONSES.payment;
      else if (/spic|hot|chili/i.test(query))                response = RESPONSES.spicy;

      addMessage(response, 'bot');
    }, delay);
  }

  function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${type}`;
    msg.innerHTML = `<span class="chat-bubble">${text.replace(/\n/g, '<br>')}</span>`;
    chatMsgs.appendChild(msg);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
  }

  let typingEl;
  function showTyping() {
    typingEl = document.createElement('div');
    typingEl.className = 'chat-msg bot';
    typingEl.innerHTML = `<span class="chat-bubble chat-typing"><span></span><span></span><span></span></span>`;
    chatMsgs.appendChild(typingEl);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
  }
  function removeTyping() { typingEl?.remove(); }
})();
