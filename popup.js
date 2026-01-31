// 获取切换开关元素
const enableToggle = document.getElementById('enableToggle');
const statusDiv = document.getElementById('status');

// 加载保存的设置
chrome.storage.sync.get('enabled', (data) => {
  const enabled = data.enabled !== undefined ? data.enabled : true;
  enableToggle.checked = enabled;
  updateStatus(enabled);
});

// 监听开关变化
enableToggle.addEventListener('change', (e) => {
  const enabled = e.target.checked;

  chrome.storage.sync.set({ enabled: enabled }, () => {
    updateStatus(enabled);
  });
});

// 更新状态显示
function updateStatus(enabled) {
  if (enabled) {
    statusDiv.textContent = '✓ 翻译功能已启用';
    statusDiv.className = 'status enabled';
  } else {
    statusDiv.textContent = '✗ 翻译功能已禁用';
    statusDiv.className = 'status disabled';
  }
}
