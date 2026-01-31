// 翻译弹窗元素
let translationPopup = null;
let isTranslating = false;

// 创建翻译弹窗
function createTranslationPopup() {
  if (translationPopup) return translationPopup;

  const popup = document.createElement('div');
  popup.id = 'text-translator-popup';
  popup.className = 'translator-popup';
  popup.innerHTML = `
    <div class="translator-header">
      <span class="translator-title">翻译结果</span>
      <button class="translator-close">&times;</button>
    </div>
    <div class="translator-content">
      <div class="translator-loading">翻译中...</div>
      <div class="translator-result" style="display: none;"></div>
    </div>
    <div class="translator-footer" style="display: none;">
      <button class="translator-copy-btn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        <span>复制译文</span>
      </button>
    </div>
  `;

  document.body.appendChild(popup);

  // 关闭按钮事件
  popup.querySelector('.translator-close').addEventListener('click', () => {
    hidePopup();
  });

  // 复制按钮事件
  popup.querySelector('.translator-copy-btn').addEventListener('click', () => {
    copyTranslation();
  });

  translationPopup = popup;
  return popup;
}

// 显示弹窗
function showPopup(x, y, text) {
  const popup = createTranslationPopup();

  // 重置状态
  popup.querySelector('.translator-loading').style.display = 'block';
  popup.querySelector('.translator-result').style.display = 'none';
  popup.querySelector('.translator-result').textContent = '';

  // 定位弹窗
  popup.style.left = `${x}px`;
  popup.style.top = `${y + 20}px`;
  popup.style.display = 'block';

  // 确保弹窗在视口内
  setTimeout(() => {
    const rect = popup.getBoundingClientRect();
    if (rect.right > window.innerWidth) {
      popup.style.left = `${window.innerWidth - rect.width - 10}px`;
    }
    if (rect.bottom > window.innerHeight) {
      popup.style.top = `${y - rect.height - 10}px`;
    }
  }, 0);

  // 开始翻译
  translateText(text);
}

// 隐藏弹窗
function hidePopup() {
  if (translationPopup) {
    translationPopup.style.display = 'none';
  }
}

// 翻译文本
async function translateText(text) {
  if (isTranslating) return;
  isTranslating = true;

  try {
    // 检查 chrome API 是否可用
    if (!chrome || !chrome.storage || !chrome.runtime) {
      isTranslating = false;
      showError('当前页面不支持翻译功能');
      return;
    }

    // 检查是否启用
    const { enabled = true } = await chrome.storage.sync.get('enabled');
    if (!enabled) {
      hidePopup();
      isTranslating = false;
      return;
    }

    // 调用后台脚本进行翻译
    chrome.runtime.sendMessage(
      { action: 'translate', text: text },
      (response) => {
        isTranslating = false;

        if (chrome.runtime.lastError) {
          showError('翻译失败: ' + chrome.runtime.lastError.message);
          return;
        }

        if (response && response.error) {
          showError('翻译失败: ' + response.error);
        } else if (response && response.translation) {
          showResult(response.translation);
        } else {
          showError('翻译失败: 未获取到翻译结果');
        }
      }
    );
  } catch (error) {
    isTranslating = false;
    showError('翻译出错: ' + error.message);
  }
}

// 显示翻译结果
function showResult(translation) {
  if (!translationPopup) return;

  const loading = translationPopup.querySelector('.translator-loading');
  const result = translationPopup.querySelector('.translator-result');
  const footer = translationPopup.querySelector('.translator-footer');

  loading.style.display = 'none';
  result.style.display = 'block';
  result.textContent = translation;
  footer.style.display = 'flex';

  // 保存当前翻译结果
  translationPopup.dataset.currentTranslation = translation;
}

// 显示错误
function showError(message) {
  if (!translationPopup) return;

  const loading = translationPopup.querySelector('.translator-loading');
  const result = translationPopup.querySelector('.translator-result');
  const footer = translationPopup.querySelector('.translator-footer');

  loading.style.display = 'none';
  result.style.display = 'block';
  result.innerHTML = `<span style="color: #e74c3c;">${message}</span>`;
  footer.style.display = 'none';
}

// 复制翻译结果
function copyTranslation() {
  if (!translationPopup) return;

  const translation = translationPopup.dataset.currentTranslation;
  if (!translation) return;

  // 复制到剪贴板
  navigator.clipboard.writeText(translation).then(() => {
    // 显示复制成功提示
    const btn = translationPopup.querySelector('.translator-copy-btn');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>已复制!</span>
    `;
    btn.classList.add('copied');

    // 1.5秒后恢复
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.classList.remove('copied');
    }, 1500);
  }).catch(err => {
    console.error('复制失败:', err);
    alert('复制失败，请手动复制');
  });
}

// 监听文本选择
document.addEventListener('mouseup', (e) => {
  // 延迟执行，确保选择完成
  setTimeout(async () => {
    const selectedText = window.getSelection().toString().trim();

    // 如果点击在弹窗内，不做任何操作
    if (translationPopup && translationPopup.contains(e.target)) {
      return;
    }

    // 如果没有选中文本，隐藏弹窗
    if (!selectedText) {
      hidePopup();
      return;
    }

    // 如果选中文本长度合适，显示翻译
    if (selectedText.length > 0 && selectedText.length < 5000) {
      showPopup(e.pageX, e.pageY, selectedText);
    }
  }, 10);
});

// 点击其他地方隐藏弹窗
document.addEventListener('mousedown', (e) => {
  if (translationPopup &&
      !translationPopup.contains(e.target) &&
      translationPopup.style.display !== 'none') {
    // 检查是否是新的文本选择
    const selection = window.getSelection();
    if (!selection.toString().trim()) {
      hidePopup();
    }
  }
});

// 监听键盘事件（ESC关闭）
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && translationPopup && translationPopup.style.display !== 'none') {
    hidePopup();
  }
});

// 监听来自 background 的快捷键消息
if (chrome && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'translateShortcut') {
      const selectedText = window.getSelection().toString().trim();
      if (selectedText && selectedText.length > 0 && selectedText.length < 5000) {
        // 获取选区位置
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          showPopup(rect.left + window.scrollX, rect.bottom + window.scrollY, selectedText);
        }
      }
      sendResponse({ success: true });
    }
  });
}
