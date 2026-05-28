// Main JavaScript for Green Vein Organic Grocery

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
    if (query.includes('免運') || query.includes('配送') || query.includes('外送') || query.includes('宅配')) {
      return '我們提供大台北地區的低溫宅配服務！訂單滿 NT$ 800 即享免運優惠。當日中午 12:00 前下單，下午即可安排送達喔！';
    }
    if (query.includes('裸賣') || query.includes('無包裝') || query.includes('自備容器') || query.includes('環保')) {
      return '我們設有「無包裝裸賣專區」，提供各種有機雜糧與無毒堅果。自備容器購買裸賣商品，每 100g 均享有 5 元減碳折扣！';
    }
    if (query.includes('時間') || query.includes('營業')) {
      return '綠脈大安門市的營業時間是：每日 08:30 - 21:30。期待您的光臨！';
    }
    if (query.includes('地址') || query.includes('位置') || query.includes('哪裡') || query.includes('交通')) {
      return '大安實體門市位於：台北市大安區和平東路二段 46 號 1 樓，近捷運科技大樓站。詳情可前往「聯絡我們」查閱地圖。';
    }
    if (query.includes('驗證') || query.includes('無毒') || query.includes('認證') || query.includes('農藥')) {
      return '綠脈的所有生鮮蔬菜均具有有機驗證，或通過第三方公正機構的 381 項無農藥殘留檢測。您可以在商品卡上直接掃描產地溯源 QR 碼查看檢驗報告！';
    }
    return '您好！我是綠脈的線上健康管家。您可以詢問我關於「配送免運門檻」、「裸賣專區規定」、「營業時間」或「食材安全認證」等問題喔！';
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

  // 4. Shopping Cart Simulator
  let cart = [];
  const cartBadge = document.getElementById('cart-count');

  window.addToCart = function(productName, price) {
    cart.push({ name: productName, price: price });
    if (cartBadge) {
      cartBadge.textContent = cart.length;
      cartBadge.style.display = 'block';
    }
    showToast(`已將 [${productName}] 加入購物車！`);
  };

  // Setup click triggers on all buttons with data-action="add"
  document.body.addEventListener('click', function(e) {
    const btn = e.target.closest('[data-action="add-to-cart"]');
    if (btn) {
      e.preventDefault();
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');
      window.addToCart(name, price);
    }
  });
});
