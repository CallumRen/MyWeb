// 获取元素
const settingsBtn = document.getElementById('settingsBtn');
const settingsDropdown = document.getElementById('settingsDropdown');
const settingsContainer = document.getElementById('settingsContainer');
const settingsConnector = document.getElementById('settingsConnector');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const themeText = themeToggleBtn.querySelector('span');

let hideTimeout; // 用于存储延迟关闭的计时器
let isDarkMode = false; // 跟踪当前主题模式

// 初始化 - 检查浏览器主题偏好和本地存储
function initTheme() {
  // 检查用户是否有保存的主题偏好
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode !== null) {
    // 使用保存的偏好
    if (savedMode === 'true') {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
    return;
  }

  // 没有保存的偏好，检测浏览器/系统主题
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (prefersDark) {
    enableDarkMode();
  } else {
    disableDarkMode();
  }
}

// 页面加载时初始化主题
initTheme();

// 显示下拉菜单
function showDropdown() {
  clearTimeout(hideTimeout);
  settingsDropdown.classList.add('active');
}

// 隐藏下拉菜单（带延迟）
function hideDropdown() {
  hideTimeout = setTimeout(() => {
    settingsDropdown.classList.remove('active');
  }, 150);
}

// 启用夜间模式
function enableDarkMode() {
  document.body.classList.add('dark-mode');
  themeIcon.classList.remove('fa-moon');
  themeIcon.classList.add('fa-sun');
  themeText.textContent = '日间模式';
  isDarkMode = true;
  localStorage.setItem('darkMode', 'true'); // 保存偏好
}

// 禁用夜间模式（启用日间模式）
function disableDarkMode() {
  document.body.classList.remove('dark-mode');
  themeIcon.classList.remove('fa-sun');
  themeIcon.classList.add('fa-moon');
  themeText.textContent = '夜间模式';
  isDarkMode = false;
  localStorage.setItem('darkMode', 'false'); // 保存偏好
}

// 切换主题模式
function toggleTheme() {
  if (isDarkMode) {
    disableDarkMode();
  } else {
    enableDarkMode();
  }
}

// 事件监听
settingsBtn.addEventListener('mouseenter', showDropdown);
settingsDropdown.addEventListener('mouseenter', showDropdown);
settingsConnector.addEventListener('mouseenter', showDropdown);
settingsContainer.addEventListener('mouseleave', hideDropdown);
themeToggleBtn.addEventListener('click', toggleTheme);

// 监听系统主题变化
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  // 只有在用户没有手动设置过主题时，才响应系统主题变化
  if (localStorage.getItem('darkMode') === null) {
    if (e.matches) {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  }
});