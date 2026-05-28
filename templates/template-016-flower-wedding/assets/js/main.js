// Main JavaScript for Flora Promise Wedding Flowers

document.addEventListener('DOMContentLoaded', function() {
  // 1. Mobile Menu Drawer Toggle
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

  // 2. Chat Assistant Logic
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
    if (query.includes('費用') || query.includes('預算') || query.includes('價格') || query.includes('多少錢')) {
      return '我們的首次一對一門市諮詢是完全免費的（約 60 分鐘）。婚禮花藝客製佈置根據規模而定，建議您參考「服務方案」頁面的預算試算表獲得初步評估！';
    }
    if (query.includes('預約') || query.includes('諮詢') || query.includes('門市')) {
      return '花樣約定的門市諮詢完全採預約制，您可以直接在「諮詢預約」頁面填寫您的婚期與需求，我們會儘速與您確認諮詢時段。';
    }
    if (query.includes('時間') || query.includes('營業')) {
      return '我們展間的營業時間是：週二至週日 10:00 - 19:00 (週一公休)。';
    }
    if (query.includes('地址') || query.includes('位置') || query.includes('哪裡') || query.includes('交通')) {
      return '工作室位於：台北市信義區忠孝東路五段 280 號 3 樓，靠近捷運永春站或市政府站。歡迎參考「聯絡我們」的交通說明。';
    }
    if (query.includes('風格') || query.includes('相簿') || query.includes('照片')) {
      return '我們提供 Classic White (經典白)、Rustic Romance (鄉村復古)、Boho Garden (波希米亞草地) 等多種風格。歡迎前往「婚禮相簿」頁面欣賞實景案例照片！';
    }
    if (query.includes('訂金') || query.includes('合約') || query.includes('退款')) {
      return '確認合作後需支付總金額的 30% 訂金保留檔期，尾款於婚禮前 14 天付清。詳細的異動規範合約上皆有說明喔！';
    }
    return '您好！我是花樣約定的線上花藝顧問。您可以詢問我關於「諮詢費用」、「營業時間」、「預約門市」、「婚禮風格」等問題喔！';
  }

  // 3. Toast Notification helper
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
