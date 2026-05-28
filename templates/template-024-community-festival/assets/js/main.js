// Main JavaScript for Grassland Life Festival (草地生活節)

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

  // 2. Chat Assistant Toggle & Logic (Festival Assistant / 節慶小助手)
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
    if (query.includes('活動') || query.includes('工作坊') || query.includes('手作') || query.includes('體驗')) {
      return '草地生活節規劃了豐富的手作體驗！包含「大屯山植物藍染」、「手作草編工藝」及「民俗彩繪風箏」。您可至「手作體驗 (services.html)」頁面瀏覽時間表，並至「線上預約 (booking.html)」報名搶占席位。';
    }
    if (query.includes('攤位') || query.includes('市集') || query.includes('招商')) {
      return '我們的文創市集招募 50 家特色攤位！包含手創小農、原民文創及在地美食。如果您想成為攤主，請至「線上預約 (booking.html)」填寫市集招商申請，招商小組會進行評選！';
    }
    if (query.includes('時間') || query.includes('日期') || query.includes('營業')) {
      return '本屆草地生活節的舉辦時間為：2026年6月19日（五）至6月21日（日）每日 10:00 - 20:00。地點在大安森林公園中央草坪區。';
    }
    if (query.includes('地址') || query.includes('交通') || query.includes('怎麼去') || query.includes('地圖') || query.includes('捷運')) {
      return '活動主會場位於：大安森林公園中央草坪。建議搭乘捷運淡水信義線至「大安森林公園站」下車，由 2 號或 5 號出口步行 2 分鐘即可抵達。詳細指南請查閱「聯絡我們 (contact.html)」。';
    }
    if (query.includes('雨天') || query.includes('下雨') || query.includes('氣候')) {
      return '若遇小雨活動照常舉行，現場備有大型遮陽棚架。如遇颱風等極端惡劣天氣，活動將順延一週，我們會即時於官網首頁及社群平台公告通知！';
    }
    return '您好！我是草地生活節的節慶小助手。您可以詢問我關於「手作工作坊預約」、「市集攤位招商」、「節慶活動時間與交通地點」或「雨天備案細則」等問題喔！';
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
