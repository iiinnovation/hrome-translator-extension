# 智能文本翻译器 Chrome 扩展

<div align="center">

![Version](https://img.shields.io/badge/version-1.1.0-blue.svg)
![Manifest](https://img.shields.io/badge/manifest-v3-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

一个简洁高效的 Chrome 扩展，专为需要快速中译英的场景设计。选中文字即可翻译，一键复制结果，完美适配日常英文输入需求。

[功能特点](#功能特点) • [安装方法](#安装方法) • [使用指南](#使用指南) • [开发说明](#开发说明)

</div>

---

## ✨ 功能特点

### 核心功能

- 🎯 **即选即译** - 鼠标选中文字自动弹出翻译结果
- 📋 **一键复制** - 点击复制按钮快速获取英文译文
- ⌨️ **快捷键支持** - `Ctrl+Shift+T` (Mac: `Cmd+Shift+T`) 快速翻译
- 🎨 **优雅界面** - 渐变紫色主题，流畅动画效果
- ⚡ **快速响应** - 基于 Google Translate API，翻译速度快
- 🔧 **智能开关** - 随时启用/禁用翻译功能
- 🌍 **自动检测** - 智能识别语言，自动翻译为英文
- 🛡️ **隐私安全** - 无数据收集，仅请求必要权限

### 使用场景

✅ 不熟悉英语但需要英文输入
✅ 快速翻译中文内容为英文
✅ 写英文邮件、文档时的翻译助手
✅ 学习英语时的翻译参考工具

---

## 📦 安装方法

### 方式一：从源码安装（推荐）

1. **克隆或下载本项目**
   ```bash
   git clone https://github.com/your-username/chrome-translator-extension.git
   cd chrome-translator-extension
   ```

2. **打开 Chrome 扩展管理页面**
   - 访问 `chrome://extensions/`
   - 或者：菜单 → 更多工具 → 扩展程序

3. **启用开发者模式**
   - 打开页面右上角的「开发者模式」开关

4. **加载扩展**
   - 点击「加载已解压的扩展程序」
   - 选择项目文件夹 `chrome-translator-extension`
   - 扩展安装完成！🎉

### 方式二：Chrome Web Store（即将上线）

> 📌 Chrome Web Store 版本正在审核中，敬请期待！

---

## 🚀 使用指南

### 基础使用

#### 1. 鼠标选择翻译（自动触发）

```
选中文字 → 自动弹出翻译窗口 → 点击「复制译文」→ 粘贴使用
```

**示例：**
- 选中文字：`你好，世界`
- 翻译结果：`Hello, World`
- 点击复制按钮，粘贴到需要的地方

#### 2. 快捷键翻译（手动触发）

```
选中文字 → 按 Ctrl+Shift+T → 弹出翻译窗口 → 复制使用
```

**快捷键：**
- Windows/Linux: `Ctrl + Shift + T`
- macOS: `Cmd + Shift + T`

#### 3. 关闭翻译窗口

- 点击窗口右上角 **×** 按钮
- 按 **ESC** 键
- 点击页面其他区域

### 扩展设置

点击浏览器工具栏的扩展图标，打开设置面板：

- 🟢 **启用翻译** - 开启自动翻译功能
- 🔴 **禁用翻译** - 暂时关闭翻译功能（保留设置）

---

## 🎬 使用演示

### 翻译流程

```
┌─────────────────┐
│  选中中文文字    │
└────────┬────────┘
         ↓
┌─────────────────┐
│  自动弹出窗口    │
│  ┌───────────┐  │
│  │ 翻译结果  │  │
│  └───────────┘  │
│  [复制译文]     │
└────────┬────────┘
         ↓
┌─────────────────┐
│  点击复制按钮    │
│  按钮变绿提示    │
│  「已复制!」     │
└────────┬────────┘
         ↓
┌─────────────────┐
│  粘贴到目标位置  │
└─────────────────┘
```

### 界面预览

**翻译窗口：**
```
┌──────────────────────────┐
│ 翻译结果              × │  ← 渐变紫色标题栏
├──────────────────────────┤
│ Hello, World             │  ← 翻译内容
├──────────────────────────┤
│            [📋 复制译文]  │  ← 复制按钮
└──────────────────────────┘
```

---

## 🛠️ 技术栈

### 核心技术

- **Chrome Extension Manifest V3** - 最新扩展规范
- **Vanilla JavaScript (ES6+)** - 零依赖，轻量高效
- **Google Translate API** - 免费翻译服务
- **Chrome Storage API** - 设置持久化存储
- **Chrome Commands API** - 快捷键支持

### 项目结构

```
chrome-translator-extension/
├── manifest.json          # 扩展配置文件（Manifest V3）
├── background.js          # Service Worker（后台脚本）
├── content.js             # Content Script（页面注入脚本）
├── popup.html             # 扩展设置面板 HTML
├── popup.js               # 设置面板交互逻辑
├── styles.css             # 翻译窗口样式
├── generate-icons.html    # 图标生成工具
├── icons/                 # 扩展图标资源
│   ├── icon16.png         # 16x16 工具栏图标
│   ├── icon48.png         # 48x48 扩展管理页图标
│   └── icon128.png        # 128x128 Chrome Web Store 图标
└── README.md              # 项目说明文档
```

### 权限说明

```json
{
  "permissions": [
    "activeTab",    // 访问当前活动标签页（仅在用户触发时）
    "storage"       // 保存启用/禁用状态
  ],
  "host_permissions": [
    "https://translate.googleapis.com/*"  // 仅访问 Google 翻译 API
  ]
}
```

**🔒 隐私承诺：**
- ✅ 最小权限原则，仅请求必要权限
- ✅ 不收集用户数据
- ✅ 不访问浏览历史
- ✅ 翻译请求通过 HTTPS 加密传输

---

## 🔧 开发说明

### 本地开发

1. **克隆项目**
   ```bash
   git clone https://github.com/your-username/chrome-translator-extension.git
   cd chrome-translator-extension
   ```

2. **加载扩展**
   - 打开 `chrome://extensions/`
   - 启用「开发者模式」
   - 点击「加载已解压的扩展程序」
   - 选择项目目录

3. **修改代码**
   - 编辑任何源文件
   - 在 `chrome://extensions/` 点击刷新图标 🔄
   - 刷新网页测试功能

### 核心文件说明

| 文件 | 功能 | 主要修改场景 |
|------|------|-------------|
| `content.js` | 文本选择监听、翻译窗口显示、复制功能 | 修改 UI 交互、窗口定位 |
| `background.js` | 翻译 API 调用、快捷键监听 | 更换翻译引擎、修改翻译逻辑 |
| `styles.css` | 翻译窗口样式 | 修改主题颜色、布局 |
| `popup.html/js` | 设置面板 | 添加新的设置选项 |
| `manifest.json` | 扩展配置、权限、快捷键 | 修改版本号、权限、快捷键 |

### 自定义修改示例

#### 修改主题颜色

编辑 `styles.css`：

```css
/* 将紫色主题改为蓝色 */
.translator-header {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.translator-copy-btn {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}
```

#### 更换翻译引擎

编辑 `background.js`：

```javascript
// 示例：改用其他翻译 API
async function translateText(text) {
  const url = `https://api.your-translator.com/translate?text=${encodeURIComponent(text)}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.translation;
}
```

#### 修改快捷键

编辑 `manifest.json`：

```json
{
  "commands": {
    "translate-selection": {
      "suggested_key": {
        "default": "Ctrl+Shift+Y",  // 改为其他快捷键
        "mac": "Command+Shift+Y"
      }
    }
  }
}
```

---

## 📋 常见问题

### Q: 为什么某些页面无法翻译？

**A:** Chrome 内部页面（如 `chrome://`、扩展商店等）禁止扩展运行，会显示「当前页面不支持翻译功能」。这是 Chrome 的安全限制。

### Q: 翻译失败怎么办？

**A:** 可能的原因：
1. 网络问题 - 检查是否能访问 Google 服务
2. API 限制 - Google Translate 免费 API 可能有频率限制
3. 文本过长 - 建议每次翻译不超过 5000 字符

### Q: 如何更改目标语言？

**A:** 当前版本固定翻译为英文。如需其他语言，可修改 `background.js` 中的 `tl=en` 参数（如 `tl=zh-CN` 为中文）。

### Q: 快捷键冲突怎么办？

**A:** 打开 `chrome://extensions/shortcuts`，找到「智能文本翻译器」，点击编辑按钮自定义快捷键。

### Q: 复制按钮无响应？

**A:** 部分网站限制了剪贴板访问权限，可以手动选中翻译结果复制（Ctrl+C）。

---

## 🗺️ 开发路线图

### v1.1.0（当前版本）✅
- [x] 复制译文按钮
- [x] 快捷键支持
- [x] 复制成功视觉反馈
- [x] API 可用性检查

### v1.2.0（计划中）
- [ ] 多语言翻译（支持选择目标语言）
- [ ] 翻译历史记录
- [ ] 收藏常用翻译
- [ ] 自定义主题颜色

### v2.0.0（未来）
- [ ] 多翻译引擎支持（DeepL、百度、有道）
- [ ] 整页翻译功能
- [ ] 单词发音功能
- [ ] 词典释义集成

---

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. **Fork** 本仓库
2. 创建特性分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add some amazing feature'`
4. 推送到分支：`git push origin feature/amazing-feature`
5. 提交 **Pull Request**

### 贡献规范

- 遵循现有代码风格
- 添加必要的注释
- 更新相关文档
- 测试功能完整性

---

## 📄 许可证

本项目采用 **MIT License** 开源协议。

```
MIT License

Copyright (c) 2026 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 📞 联系方式

- **Issues**: [GitHub Issues](https://github.com/your-username/chrome-translator-extension/issues)
- **Pull Requests**: [GitHub PRs](https://github.com/your-username/chrome-translator-extension/pulls)
- **Email**: your-email@example.com

---

## 🙏 致谢

- [Google Translate API](https://translate.googleapis.com/) - 提供翻译服务
- [Chrome Extensions Documentation](https://developer.chrome.com/docs/extensions/) - 开发文档
- 所有贡献者和使用者

---

<div align="center">

**如果这个项目对你有帮助，请给个 ⭐ Star 支持一下！**

Made with ❤️ by [Your Name]

</div>
