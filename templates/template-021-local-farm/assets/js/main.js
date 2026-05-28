// Main JavaScript for Golden Ray Farm (禾光農場)

document.addEventListener('DOMContentLoaded', function() {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      if (navMenu.classList.contains('active')) {
        menuToggle.innerHTML = '✕';
      } else {
        menuToggle.innerHTML = '☰';
      }
    });
  }

  // Highlight active page link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // 2. Chat Assistant Toggle & Logic
  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const chatClose = document.getElementById('chat-close');
  const chatSend = document.getElementById('chat-send');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');

  if (chatToggle && chatWindow && chatClose) {
    chatToggle.addEventListener('click', () => {
      chatWindow.classList.add('active');
    });

    chatClose.addEventListener('click', () => {
      chatWindow.classList.remove('active');
    });

    if (chatSend && chatInput) {
      const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage('user', text);
        chatInput.value = '';

        setTimeout(() => {
          const response = getBotResponse(text);
          appendMessage('bot', response);
        }, 600);
      };

      chatSend.addEventListener('click', handleSend);
      chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }
  }

  function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-msg', sender);
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotResponse(query) {
    query = query.toLowerCase();
    if (query.includes('蔬菜') || query.includes('菜箱') || query.includes('訂閱') || query.includes('配送')) {
      return '我們提供每週宅配的「禾光旬味有機蔬菜箱」！內含 6 樣當季契作無毒葉菜、2 樣根莖類及手作小農漬物。單次體驗 NT$ 650，訂閱一季（12週）可享 9 折優惠與免運喔！詳情可前往「線上預約 (booking.html)」了解。';
    }
    if (query.includes('採摘') || query.includes('採草莓') || query.includes('番茄') || query.includes('採果')) {
      return '禾光農場目前正值「春季有機番茄與草莓採摘季」！採摘活動採完全預約制，以保障參觀品質。每人門票 NT$ 150 可折抵現場採摘消費。詳情請至「課程體驗 (services.html)」查閱。';
    }
    if (query.includes('時間') || query.includes('營業') || query.includes('參觀')) {
      return '禾光農場大安生態園區開放參觀時間為：週二至週日 09:00 - 17:00（每週一為土地休養整地日，不對外開放）。';
    }
    if (query.includes('路線') || query.includes('地址') || query.includes('怎麼去') || query.includes('地圖') || query.includes('交通')) {
      return '大安示範農區位於：台北市大安區臥龍街 188 號（近捷運麟光站，步行約 8 分鐘）。詳細大眾客運指南，可至「聯絡我們 (contact.html)」頁面查閱交通地圖！';
    }
    if (query.includes('diy') || query.includes('體驗') || query.includes('食農') || query.includes('活動')) {
      return '我們每週末都有開設「親子食農手作體驗」！包含自製窯烤有機披薩、落葉堆肥泥土學等課程。每班僅限 15 組家庭，非常適合週末親子共學！';
    }
    return '您好！我是禾光的田園小管家。您可以詢問我關於「有機蔬菜箱訂閱」、「草莓番茄採摘季節」、「週末DIY體驗課」或「農場交通位置」等問題喔！';
  }

  // 3. Toast Notification Helper
  window.showToast = function(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.classList.add('toast-container');
      document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 50);
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };
});
