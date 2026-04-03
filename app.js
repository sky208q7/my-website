// 今日幸运色 - 核心逻辑

// 颜色映射表
const colorMap = [
  { hex: '#FF6B6B', name: '红色', meaning: '热情似火，今日你最闪耀' },
  { hex: '#FFD93D', name: '黄色', meaning: '金光闪闪，财运亨通' },
  { hex: '#FF85A2', name: '粉色', meaning: '甜蜜浪漫，桃花朵朵' },
  { hex: '#6BCB77', name: '绿色', meaning: '生机勃勃，活力满满' },
  { hex: '#4D96FF', name: '蓝色', meaning: '沉静专注，智慧如海' },
  { hex: '#9D5ED9', name: '紫色', meaning: '神秘放松，自在悠然' },
  { hex: '#FF9F45', name: '橙色', meaning: '温暖阳光，快乐加倍' },
  { hex: '#4ECDC4', name: '青色', meaning: '清新自然，灵感涌现' },
  { hex: '#FF6B9D', name: '玫红', meaning: '自信迷人，魅力四射' },
  { hex: '#C7F464', name: '嫩绿', meaning: '新的开始，充满希望' },
  { hex: '#A8E6CF', name: '薄荷', meaning: '清爽舒适，心情愉悦' },
  { hex: '#FFB347', name: '杏色', meaning: '温柔以待，好运连连' },
];

// 文字转颜色索引（确保相同文字总是相同颜色）
function textToColorIndex(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash) % colorMap.length;
}

// 获取今日颜色（基于日期 + 文字）
function getTodayColor(text) {
  const today = new Date();
  const dateSeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const textIndex = textToColorIndex(text);
  const combinedIndex = (dateSeed + textIndex) % colorMap.length;
  return colorMap[combinedIndex];
}

// 格式化日期
function formatDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const weekday = weekdays[today.getDay()];
  return `${year}年${month}月${day}日 ${weekday}`;
}

// DOM 元素
const inputPage = document.getElementById('input-page');
const resultPage = document.getElementById('result-page');
const keywordInput = document.getElementById('keyword-input');
const submitBtn = document.getElementById('submit-btn');
const retryBtn = document.getElementById('retry-btn');
const colorDisplay = document.getElementById('color-display');
const dateDisplay = document.getElementById('date-display');
const colorCode = document.getElementById('color-code');
const colorName = document.getElementById('color-name');
const meaningText = document.getElementById('meaning-text');

// 切换到结果页
function showResult(colorData) {
  colorDisplay.style.backgroundColor = colorData.hex;
  dateDisplay.textContent = formatDate();
  colorCode.textContent = colorData.hex;
  colorName.textContent = colorData.name;
  meaningText.textContent = colorData.meaning;
  
  inputPage.classList.remove('active');
  resultPage.classList.add('active');
}

// 切换到输入页
function showInput() {
  resultPage.classList.remove('active');
  inputPage.classList.add('active');
  keywordInput.value = '';
  keywordInput.focus();
}

// 提交处理
function handleSubmit() {
  const text = keywordInput.value.trim();
  if (!text) {
    keywordInput.focus();
    return;
  }
  
  const colorData = getTodayColor(text);
  showResult(colorData);
}

// 事件监听
submitBtn.addEventListener('click', handleSubmit);

retryBtn.addEventListener('click', showInput);

keywordInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSubmit();
  }
});

// 页面加载时聚焦输入框
window.addEventListener('load', () => {
  keywordInput.focus();
});
