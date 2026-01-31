// 监听来自content script的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'translate') {
    translateText(request.text)
      .then(translation => {
        sendResponse({ translation: translation });
      })
      .catch(error => {
        sendResponse({ error: error.message });
      });

    // 返回true表示异步响应
    return true;
  }
});

// 翻译函数 - 使用Google Translate API
async function translateText(text) {
  try {
    // 检测是否已经是英文
    if (isEnglish(text)) {
      return text;
    }

    // 使用Google Translate的免费API
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(text)}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('翻译服务暂时不可用');
    }

    const data = await response.json();

    // 解析翻译结果
    if (data && data[0]) {
      const translatedText = data[0]
        .map(item => item[0])
        .filter(Boolean)
        .join('');

      return translatedText || '翻译失败';
    }

    throw new Error('无法获取翻译结果');
  } catch (error) {
    console.error('Translation error:', error);
    throw error;
  }
}

// 简单检测是否为英文
function isEnglish(text) {
  // 如果文本主要由英文字母和标点组成，则认为是英文
  const englishChars = text.match(/[a-zA-Z]/g) || [];
  const totalChars = text.replace(/\s/g, '').length;

  return englishChars.length / totalChars > 0.8;
}

// 初始化默认设置
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({ enabled: true });
});

// 监听快捷键命令
chrome.commands.onCommand.addListener((command) => {
  if (command === 'translate-selection') {
    // 获取当前活动标签页
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        // 向content script发送消息
        chrome.tabs.sendMessage(tabs[0].id, { action: 'translateShortcut' });
      }
    });
  }
});
