// Main JavaScript for Warm Pet Clinic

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
    if (query.includes('急診') || query.includes('夜間') || query.includes('電話') || query.includes('緊急')) {
      return '我們提供大安旗艦院區的「24小時夜間急診專線」：02-2362-9988。夜間急診時段為每日 21:30 - 隔日清晨 08:30。若有緊急狀況，請立即撥打電話以利值班獸醫預先準備急救儀器喔！';
    }
    if (query.includes('預防針') || query.includes('疫苗') || query.includes('狂犬病') || query.includes('三合一') || query.includes('五合一')) {
      return '貓咪基礎疫苗建議施打「貓三合一」，狗狗則是「十合一」或「狂犬病疫苗」。建議滿二個月大的幼犬貓即可帶來進行第一次施打，每年需定期追加一次喔！';
    }
    if (query.includes('時間') || query.includes('營業') || query.includes('看診')) {
      return '門診看診時間為：每日 09:00 - 12:00（上午診）、14:00 - 17:30（下午診）、18:30 - 21:30（晚上診）。夜間急診則從 21:30 持續至隔日清晨 08:30。';
    }
    if (query.includes('洗牙') || query.includes('健檢') || query.includes('健康檢查') || query.includes('費用')) {
      return '我們提供毛孩全方位洗牙與全身健康檢查！基礎健檢方案 NT$ 3,200 起（含血檢、X光），洗牙則需事先進行氣體麻醉評估，歡迎前往「預約就診 (booking.html)」登記預約，或撥打電話諮詢詳細費用！';
    }
    if (query.includes('結紮') || query.includes('手術') || query.includes('避孕')) {
      return '毛孩建議在 5-8 個月大、尚未發情前完成結紮手術。結紮手術均需配合事前禁食禁水 8 小時，術後贈送免費傷口檢查，歡迎線上掛號！';
    }
    return '您好！我是溫馨寵物醫院的線上小管家。您可以詢問我關於「24H夜間急診專線」、「預防針疫苗須知」、「洗牙健檢費用」或「結紮手術注意事項」等問題喔！';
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
