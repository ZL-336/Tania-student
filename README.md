# 个人作品集 · 静态网站

> 原生 HTML + CSS + JavaScript 构建的个人作品集网站，深色主题，响应式适配电脑与手机端。

---

## 📁 目录结构

```
portfolio/
├── index.html          # 首页 – Hero 区块 + 技能标签
├── about.html          # 关于我 – 个人介绍 + 技术栈
├── projects.html       # 项目展示 – 截图 + 简介 + GitHub 链接
├── contact.html        # 联系方式 – 联系信息 + 留言表单
├── css/
│   └── style.css       # 全局样式（深色主题、响应式）
├── js/
│   └── main.js         # 全局脚本（导航、动画、表单）
├── images/             # 项目截图存放目录（可自行添加）
└── README.md           # 本文件
```

## 🚀 功能特性

| 特性 | 说明 |
|------|------|
| **四个独立页面** | 首页、关于我、项目展示、联系方式 |
| **导航跳转** | 顶部导航栏四页互跳，当前页自动高亮 |
| **深色主题** | 全局深色配色，紫色主色调，毛玻璃导航 |
| **响应式布局** | 适配电脑、平板、手机，移动端汉堡菜单 |
| **项目卡片** | 展示截图占位、项目简介、GitHub / 演示链接 |
| **联系表单** | 模拟提交反馈，真实部署后可对接后端 API |
| **滚动动画** | IntersectionObserver 驱动的淡入效果 |
| **代码注释** | CSS / JS / HTML 均包含详细中文注释 |

## 🖥️ 本地打开

### 方法一：直接打开（最简单）

用浏览器直接打开 HTML 文件即可：

```bash
# 在资源管理器中双击，或命令行执行：
start portfolio/index.html
```

> ⚠️ 注意：直接打开文件时，页面间跳转（`<a href>`）正常工作。
> 部分浏览器的 `file://` 协议会限制某些 API 但不影响本网站功能。

### 方法二：本地 HTTP 服务器（推荐）

使用本地服务器可获得最佳体验，避免 `file://` 的限制。

**使用 Python（如果已安装 Python）：**

```bash
# 进入项目目录
cd portfolio

# Python 3
python -m http.server 8000

# 然后浏览器打开 http://localhost:8000
```

**使用 Node.js（如果已安装 Node）：**

```bash
# 安装 http-server（一次）
npm install -g http-server

# 启动服务
http-server portfolio -p 8000

# 浏览器打开 http://localhost:8000
```

**使用 VS Code Live Server（推荐）：**

1. 安装 VS Code 扩展 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
2. 在 `portfolio/` 目录上右键 → **Open with Live Server**
3. 浏览器自动打开 `http://127.0.0.1:5500`

## 🌐 部署到 GitHub Pages

完整步骤（约 5 分钟）：

### 1. 创建 GitHub 仓库

- 登录 [GitHub](https://github.com)
- 点击右上角 **+** → **New repository**
- 仓库名建议：`username.github.io`（展示型）或 `portfolio`（项目型）
- 选择 **Public**，不要勾选初始化文件
- 点击 **Create repository**

### 2. 初始化并推送代码

```bash
# 在 portfolio 目录中初始化 Git
cd portfolio
git init

# 添加所有文件并提交
git add .
git commit -m "初始化个人作品集网站"

# 关联远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送到 GitHub
git push -u origin main
```

> 如果默认分支是 `master`，将上面的 `main` 替换为 `master`。

### 3. 开启 GitHub Pages

- 在 GitHub 仓库页面点击 **Settings**
- 左侧菜单选择 **Pages**
- **Source** 选择 **Deploy from a branch**
- **Branch** 选择 `main`（或 `master`），目录选 `/ (root)`
- 点击 **Save**
- 等待 1–2 分钟后，访问 `https://你的用户名.github.io/仓库名/`

> 如果仓库名是 `username.github.io`，访问地址就是 `https://你的用户名.github.io/`

### 4. 后续更新

修改文件后执行：

```bash
git add .
git commit -m "更新内容说明"
git push
```

GitHub Pages 会自动重新部署，通常 1–2 分钟生效。

## 🖼️ 添加真实项目截图

1. 将截图放入 `images/` 目录（支持 PNG / JPG / WebP 格式）
2. 打开 `projects.html`，找到对应卡片的 `project-thumb` 区域
3. 替换占位文字为 `<img>` 标签：

```html
<!-- 修改前 -->
<div class="project-thumb">
  <span>📋 项目截图占位</span>
</div>

<!-- 修改后 -->
<div class="project-thumb">
  <img src="images/project1.png" alt="项目一截图">
</div>
```

## 🛠️ 自定义指南

- **修改个人信息**：编辑各 HTML 文件中的文本内容
- **修改主题色**：打开 `css/style.css`，修改 `:root` 中的 `--accent` 变量值
- **修改头像**：`about.html` 中的 `.avatar` 区域可替换为 `<img>` 标签
- **修改联系信息**：`contact.html` 中的 `.contact-item` 区域
- **修改技能标签**：`index.html` 中的 `.skills-grid` 区域

## 📄 许可

MIT License — 可自由使用、修改和商用。
