// Main JavaScript for Focus Space (聚光空間)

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

  // 2. Chat Assistant Toggle & Logic (Community Assistant / 社群管家)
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
    if (query.includes('價格') || query.includes('方案') || query.includes('費用') || query.includes('月租')) {
      return '聚光空間提供靈活方案！開放座位一日券 NT$ 300，月租共享座位 NT$ 4,500/月，固定獨立桌 NT$ 6,500/月，微型獨立辦公室 NT$ 12,000/月起。詳情可前往「方案與服務 (services.html)」查閱。';
    }
    if (query.includes('預約') || query.includes('體驗') || query.includes('預約座位')) {
      return '歡迎線上預約！我們提供首次預約享一日免費體驗。您可直接至「線上預約 (booking.html)」頁面提交姓名與日期，我們將為您保留專屬工作席位。';
    }
    if (query.includes('會議室') || query.includes('電話亭') || query.includes('包場')) {
      return '書屋配備 3 間多功能會議室（4-12人），配有高清電視、白板及獨立空調，費用 NT$ 350/小時起，亦有免費單人隔音電話亭。預約詳情請至「會議室詳情 (service-detail.html)」查閱。';
    }
    if (query.includes('地址') || query.includes('位置') || query.includes('怎麼去') || query.includes('地圖') || query.includes('捷運')) {
      return '我們位於：台北市信義區基隆路一段 100 號 4 樓（近捷運市政府站 2 號出口，步行約 5 分鐘，交通極為方便）。詳細指南可查閱「聯絡我們 (contact.html)」。';
    }
    if (query.includes('活動') || query.includes('沙龍') || query.includes('課程')) {
      return '我們每週都舉辦「創客閃電沙龍」與創業分享會！近期活動包括新創融資對接會、AI工具實操課等。詳情請至「社群動態 (blog.html)」查閱報名。';
    }
    return '您好！我是聚光的社群管家。您可以詢問我關於「共享座位月租方案」、「一日體驗預約」、「會議室包場收費」或「空間地址交通」等問題喔！';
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
