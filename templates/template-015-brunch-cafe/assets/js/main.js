// Main JavaScript for Linger Cafe & Brunch

document.addEventListener('DOMContentLoaded', function() {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const leftLinks = document.getElementById('left-links');
  const rightLinks = document.getElementById('right-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      leftLinks.classList.toggle('active');
      rightLinks.classList.toggle('active');
      if (leftLinks.classList.contains('active')) {
        menuToggle.innerHTML = '✕';
      } else {
        menuToggle.innerHTML = '☰';
      }
    });
  }

  // Highlight active page link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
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

    // Send Message on click or Enter
    if (chatSend && chatInput) {
      const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // User message
        appendMessage('user', text);
        chatInput.value = '';

        // Bot typing response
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
    if (query.includes('低消') || query.includes('費用') || query.includes('多少錢')) {
      return '我們的店內最低消費為每人一杯飲品或一份主餐。期待您的蒞臨！';
    }
    if (query.includes('預約') || query.includes('訂位') || query.includes('客滿')) {
      return '我們提供平日與假日的線上訂位服務！假日座位有限，建議您提前於「線上訂位」頁面預約。預約座位將保留 10 分鐘，部分位置也開放現場候位喔！';
    }
    if (query.includes('時間') || query.includes('幾點') || query.includes('營業')) {
      return '晨光漫步的營業時間是每日 09:00 至 18:00 (最後點餐時間為 17:00)。';
    }
    if (query.includes('地址') || query.includes('位置') || query.includes('哪裡') || query.includes('交通')) {
      return '我們位於台北市大安區新生南路三段 108 號，靠近捷運公館站與台大商圈。歡迎參考「聯絡我們」頁面的詳細交通指南！';
    }
    if (query.includes('肉桂捲') || query.includes('點心') || query.includes('甜點') || query.includes('推薦') || query.includes('餐點')) {
      return '店內招牌是「焦糖威士忌肉桂捲」與「晨光經典拼盤」！手沖咖啡則強烈推薦「衣索比亞 耶加雪菲」。';
    }
    if (query.includes('寵物') || query.includes('狗') || query.includes('貓')) {
      return '我們是寵物友善餐廳！只要牽繩或放置於提袋/推車內，非常歡迎您帶毛孩一起來享受陽光早午餐。';
    }
    if (query.includes('限時') || query.includes('時間限制')) {
      return '平日不限時（若無候位），週末與例假日用餐時間限制為 120 分鐘。';
    }
    return '您好！我是晨光漫步的 AI 助理。您可以詢問我關於「低消」、「營業時間」、「店內地址」、「預約訂位」或是「推薦餐點」等問題喔！';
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
    
    // Trigger CSS animation
    setTimeout(() => toast.classList.add('show'), 50);
    
    // Auto remove after 3s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };
});
