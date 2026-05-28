// Main JavaScript for Vanguard Language Academy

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
    if (query.includes('學費') || query.includes('費用') || query.includes('價格') || query.includes('方案') || query.includes('收費')) {
      return '啟航語文提供多種彈性方案！目前最熱門的「全語境雙語精修班」每期 NT$ 6,800/月（含教材與課後輔導）。自學員程度測驗後，可依個人進度選擇最划算的學季/學年方案，首期還送一對一外教對話課！';
    }
    if (query.includes('程度') || query.includes('測驗') || query.includes('測試') || query.includes('自測') || query.includes('分班')) {
      return '我們提供線上的「5分鐘快速聽力與文法程度測驗」，您可以前往「預約試聽 (booking.html)」頁面，點擊程度測試按鈕即刻自測，測驗完畢後將自動為您推薦最適合的班級！';
    }
    if (query.includes('時間') || query.includes('營業') || query.includes('上課')) {
      return '我們的實體大安分校開放諮詢時間為：週一至週五 13:30 - 21:30，週六 09:00 - 18:00（週日休館）。線上客服則是每日 09:00 - 22:00 在線。';
    }
    if (query.includes('試聽') || query.includes('預約') || query.includes('體驗') || query.includes('免費')) {
      return '現在加入會員即可免費預約 1 堂 45 分鐘的「外教互動體驗課」！您可以在線上填寫「預約試聽」表單，我們的課程顧問會主動聯繫您確認時段與教材。';
    }
    if (query.includes('師資') || query.includes('老師') || query.includes('外師') || query.includes('中師')) {
      return '啟航的所有外師均持有 TEFL/TESOL 國際英語教學證照，並具有 3 年以上亞洲學員教學經驗。我們秉持「雙師制」，課後由專業中師進行一對一作業輔導與盲點突破，確保成效！';
    }
    return '您好！我是啟航學院的線上小助手。您可以詢問我關於「學費與優惠方案」、「線上分班程度測驗」、「免費預約試聽課」或「中外師資陣容」等問題喔！';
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
