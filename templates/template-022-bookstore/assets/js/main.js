// Main JavaScript for Time Bookstore (時光書屋)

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

  // 2. Chat Assistant Toggle & Logic (Reading Assistant / 書房小助理)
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
    if (query.includes('活動') || query.includes('講座') || query.includes('沙龍') || query.includes('報名')) {
      return '時光書屋每週五晚上都會舉辦「時光閱讀沙龍」或作家分享會！您可以前往「沙龍講座 (services.html)」頁面瀏覽當期日程，並在「線上預約 (booking.html)」頁面提交報名搶占席位。';
    }
    if (query.includes('場地') || query.includes('租借') || query.includes('空間')) {
      return '我們的二樓提供「靜謐閱讀空間」與「沙龍會議場地租借」服務，配有投影設備及精緻手沖咖啡。可提供 10-30 人的聚會。預約詳情請至「線上預約 (booking.html)」填寫申請。';
    }
    if (query.includes('咖啡') || query.includes('菜單') || query.includes('飲料') || query.includes('點心')) {
      return '書屋內設有時光咖啡角，精選耶加雪菲手沖咖啡與在地包種茶，並提供當日手作肉桂捲。購書讀者可享飲品 9 折優惠喔！';
    }
    if (query.includes('營業時間') || query.includes('時間') || query.includes('開門')) {
      return '時光書屋的營業時間為：每日 11:00 - 21:00（每週二為休館讀書日，不對外開放，以便我們整理新進圖書）。';
    }
    if (query.includes('地址') || query.includes('交通') || query.includes('位置') || query.includes('地圖') || query.includes('捷運')) {
      return '我們位於：台北市大安區溫州街 48 號（近捷運公館站 3 號出口，步行約 6 分鐘，溫州街靜謐巷弄內）。詳細交通指引請查閱「聯絡我們 (contact.html)」。';
    }
    return '您好！我是時光書房的小助理。您可以詢問我關於「近期沙龍講座」、「場地空間租借」、「咖啡飲品菜單」或「書屋營業時間與交通位置」等問題喔！';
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
