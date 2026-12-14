// 1. توليد النجوم والجزيئات الذهبية المتحركة في الخلفية
(function createRamadanAtmosphere() {
  const layer = document.getElementById('starsLayer');
  if (!layer) return;

  for (let i = 0; i < 42; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = (Math.random() * 2.6 + 1.4).toFixed(1) + 'px';
    star.style.width = size;
    star.style.height = size;
    star.style.top = (Math.random() * 100).toFixed(2) + '%';
    star.style.left = (Math.random() * 100).toFixed(2) + '%';
    star.style.setProperty('--dur', (Math.random() * 3.5 + 2.5).toFixed(1) + 's');
    star.style.setProperty('--delay', (Math.random() * 4).toFixed(1) + 's');
    layer.appendChild(star);
  }

  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('span');
    spark.className = 'floating-spark';
    spark.style.left = (Math.random() * 96 + 2).toFixed(1) + '%';
    spark.style.setProperty('--rise-dur', (Math.random() * 8 + 10).toFixed(1) + 's');
    spark.style.setProperty('--rise-delay', (Math.random() * 9).toFixed(1) + 's');
    spark.style.setProperty('--sway', (Math.random() * 70 - 35).toFixed(0) + 'px');
    layer.appendChild(spark);
  }
})();

// 2. الساعة الحية والتاريخ العربي (لصفحة index.html)
function updateDateTime() {
  const dateEl = document.getElementById('liveDate');
  const timeEl = document.getElementById('liveTime');
  if (!dateEl || !timeEl) return;

  const now = new Date();
  dateEl.textContent = '📅 ' + now.toLocaleDateString('ar-BH', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  timeEl.textContent = '🕒 ' + now.toLocaleTimeString('ar-BH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}
if (document.getElementById('liveDate')) {
  updateDateTime();
  setInterval(updateDateTime, 1000);
}

// 3. إدارة الخبرين الكتابيين (لصفحة news.html)
const DEFAULT_NEWS = {
  t1: 'افتتاح المجلس الرمضاني السنوي',
  b1: 'يسر مجلس عائلة المرحوم الحاج حسن الشيخ دعوتكم لحضور الليالي الرمضانية المباركة يومياً بعد صلاة العشاء، حيث تقام تلاوة القرآن الكريم واللقاء الأخوي لتعزيز أواصر المحبة والتواصل بين أبناء العائلة والأصدقاء.',
  d1: 'رمضان المبارك • مجلس عائلة الحاج حسن الشيخ',
  t2: 'إحياء ليالي القدر المباركة والختمة القرآنية',
  b2: 'يعلن المجلس عن برنامج إحياء ليالي القدر المباركة وختم القرآن الكريم وإهداء ثوابها لروح المرحوم الحاج حسن الشيخ، سائلين الله أن يتغمده بواسع رحمته وأن يبارك للحضور الكريم في أعمالهم وطاعاتهم.',
  d2: 'رمضان المبارك • اللجنة المنظمة للمجلس'
};

const STORAGE_KEY = 'majlis_alshaikh_two_news_v1';

function renderNews(data) {
  const n1t = document.getElementById('news1Title');
  if (!n1t) return;
  n1t.textContent = data.t1;
  document.getElementById('news1Body').textContent = data.b1;
  document.getElementById('news1Date').textContent = data.d1;

  document.getElementById('news2Title').textContent = data.t2;
  document.getElementById('news2Body').textContent = data.b2;
  document.getElementById('news2Date').textContent = data.d2;
}

window.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('news1Title')) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      renderNews(raw ? JSON.parse(raw) : DEFAULT_NEWS);
    } catch (e) {
      renderNews(DEFAULT_NEWS);
    }
  }
});

function toggleEditor() {
  const editor = document.getElementById('newsEditor');
  if (!editor) return;
  if (editor.classList.contains('open')) {
    editor.classList.remove('open');
    return;
  }
  const pin = prompt('أدخل الرمز السري لتعديل الخبرين (2026):');
  if (pin !== '2026') {
    if (pin !== null) alert('الرمز السري غير صحيح.');
    return;
  }
  document.getElementById('editTitle1').value = document.getElementById('news1Title').textContent;
  document.getElementById('editBody1').value = document.getElementById('news1Body').textContent;
  document.getElementById('editDate1').value = document.getElementById('news1Date').textContent;

  document.getElementById('editTitle2').value = document.getElementById('news2Title').textContent;
  document.getElementById('editBody2').value = document.getElementById('news2Body').textContent;
  document.getElementById('editDate2').value = document.getElementById('news2Date').textContent;

  editor.classList.add('open');
}

function closeEditor() {
  const editor = document.getElementById('newsEditor');
  if (editor) editor.classList.remove('open');
}

function saveNews() {
  const updated = {
    t1: document.getElementById('editTitle1').value.trim() || DEFAULT_NEWS.t1,
    b1: document.getElementById('editBody1').value.trim() || DEFAULT_NEWS.b1,
    d1: document.getElementById('editDate1').value.trim() || DEFAULT_NEWS.d1,
    t2: document.getElementById('editTitle2').value.trim() || DEFAULT_NEWS.t2,
    b2: document.getElementById('editBody2').value.trim() || DEFAULT_NEWS.b2,
    d2: document.getElementById('editDate2').value.trim() || DEFAULT_NEWS.d2
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  renderNews(updated);
  closeEditor();
}

function resetNews() {
  localStorage.removeItem(STORAGE_KEY);
  renderNews(DEFAULT_NEWS);
  closeEditor();
}

// 4. نسخ معرف حساب الإنستغرام (لصفحة social.html)
function copyInstagramHandle() {
  const handle = '@majlis_alshaikh';
  const feedback = document.getElementById('copyFeedback');
  if (!feedback) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(handle).then(() => {
      feedback.textContent = '✓ تم نسخ معرف الحساب: @majlis_alshaikh';
      setTimeout(() => { feedback.textContent = ''; }, 3000);
    });
  } else {
    feedback.textContent = 'معرف الحساب: @majlis_alshaikh';
  }
}
