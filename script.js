// ===== 博客文章数据 =====
const posts = [
  {
    id: 'first-blog',
    title: '我也有博客啦！',
    date: '2026-06-21',
    tags: ['生活', '随笔'],
    excerpt: '搭好了自己的博客，第一篇新文章，记录一下这个小小的里程碑。',
    body: `
<p>折腾了一下午，终于把这个博客搞定了！🎉</p>
<p>说起来也挺神奇的——从零开始，写代码、提交、推送、上线，整个过程也就半个小时。现在全世界的网友都能访问这个小角落了。</p>
<h2>为什么要搭博客</h2>
<p>主要有三个原因：</p>
<ul>
  <li>想有个自己的地盘，不用受平台限制</li>
  <li>把学到的东西记下来，教别人的同时也是在教自己</li>
  <li>几年后回头看看，应该挺有意思的</li>
</ul>
<h2>搭建过程</h2>
<p>这次用了最简单的方案：<strong>纯 HTML + CSS + JavaScript</strong>，不需要任何框架和构建工具。托管在 GitHub Pages，完全免费。</p>
<blockquote>简单的东西往往是最好的东西。</blockquote>
<p>虽然功能不多，但该有的都有了——文章列表、详情页、主题切换、响应式布局。后面慢慢完善吧。</p>
<h2>接下来</h2>
<p>以后打算每周至少写一篇，内容不确定——可能是技术笔记，可能是读书感悟，也可能就是些日常碎碎念。</p>
<p>OK，第一篇文章就写到这里。你好，世界！👋</p>
    `
  },
  {
    id: 'hello-world',
    title: '你好，世界！',
    date: '2026-06-15',
    tags: ['随笔', '生活'],
    excerpt: '这是我的第一篇博客文章。写下一段文字，记录一个开始。',
    body: `
<p>欢迎来到我的博客。</p>
<p>这里是我记录想法、分享知识的小角落。不管是技术笔记、读书感悟，还是生活琐事，我都会写在这里。</p>
<h2>为什么要写博客</h2>
<p>写作是最好的思考方式。把脑子里的想法写下来，才会发现哪些是自己真正理解的，哪些只是一知半解。</p>
<blockquote>写下即是思考。—— 某位智者</blockquote>
<p>另外，博客也是一个很好的时间胶囊。多年后回头看看自己当初的想法，一定很有意思。</p>
<h2>接下来写什么</h2>
<p>我计划写一些关于前端开发、JavaScript 技巧、以及日常读书笔记的内容。如果你碰巧看到这里，欢迎常来看看。</p>
<p>感谢阅读！</p>
    `
  },
  {
    id: 'js-tips-1',
    title: 'JavaScript 实用技巧（一）',
    date: '2026-06-17',
    tags: ['JavaScript', '技术'],
    excerpt: '分享几个日常开发中常用的 JavaScript 小技巧，让代码更简洁优雅。',
    body: `
<p>JavaScript 中有很多实用但容易被忽略的技巧。今天分享几个我常用的。</p>
<h2>1. 可选链操作符 (?.)</h2>
<p>访问深层嵌套的对象属性时，不再需要写一堆 <code>&&</code> 判断：</p>
<pre><code>// 以前
const city = user && user.address && user.address.city;

// 现在
const city = user?.address?.city;</code></pre>
<h2>2. 空值合并操作符 (??)</h2>
<p>只在值为 <code>null</code> 或 <code>undefined</code> 时使用默认值：</p>
<pre><code>const name = input ?? '默认名称';
// 注意：input 为 '' 或 0 时不会被替换</code></pre>
<h2>3. 数组去重</h2>
<pre><code>const unique = [...new Set([1, 2, 2, 3])];
// => [1, 2, 3]</code></pre>
<h2>4. 解构赋值 + 重命名</h2>
<pre><code>const { name: userName, age } = user;
// 把 name 重命名为 userName</code></pre>
<p>这些小技巧在日常开发中非常实用，希望对你也有帮助。</p>
    `
  },
  {
    id: 'reading-notes-1',
    title: '《代码整洁之道》读书笔记',
    date: '2026-06-19',
    tags: ['读书', '编程'],
    excerpt: '重温经典，关于写好代码的一些基本原则和感悟。',
    body: `
<p>最近重读了 Robert C. Martin 的《代码整洁之道》，摘录一些核心观点。</p>
<h2>有意义的命名</h2>
<p>变量名应该回答这三个问题：<strong>它为什么存在、它做什么事、它该怎么用</strong>。如果名称需要注释来补充说明，那就不算是一个好名字。</p>
<h2>函数要短小</h2>
<p>每个函数应该只做一件事，做好一件事，并且只做这一件事。</p>
<blockquote>函数的第一规则是短小，第二规则是还要更短小。</blockquote>
<h2>注释</h2>
<p>好代码本身就是最好的文档。与其花时间写注释解释糟糕的代码，不如花时间把代码写清楚。</p>
<h2>错误处理</h2>
<p>错误处理不应该搞乱代码的逻辑。使用异常而不是返回码；先写 try-catch-finally 语句。</p>
<p>每读一次都有新的收获。好书值得反复看。</p>
    `
  },
  {
    id: 'my-setup',
    title: '我的开发环境配置',
    date: '2026-06-20',
    tags: ['工具', '效率'],
    excerpt: '分享一下我常用的开发工具和编辑器配置，打造一个舒适的工作环境。',
    body: `
<p>一个好的开发环境能让工作效率翻倍。分享一下我目前在用的工具链。</p>
<h2>编辑器：VS Code</h2>
<p>主力编辑器还是 VS Code。轻量、插件丰富、社区活跃。</p>
<h3>必备插件</h3>
<ul>
  <li><strong>Prettier</strong> — 代码格式化</li>
  <li><strong>ESLint</strong> — 代码质量检查</li>
  <li><strong>GitLens</strong> — Git 增强</li>
  <li><strong>Tailwind CSS IntelliSense</strong> — 智能提示</li>
</ul>
<h2>终端</h2>
<p>使用 <strong>Windows Terminal</strong> + <strong>Git Bash</strong>，配合 <strong>Oh My Posh</strong> 美化提示符。</p>
<h2>字体</h2>
<p>编程字体推荐 <strong>Cascadia Code</strong>（微软出品）或 <strong>Fira Code</strong>，两者都有漂亮的连字特性。</p>
<h2>浏览器</h2>
<p>主力 Edge（Chromium 内核，好用），搭配 Chrome 做兼容测试。</p>
<p>好工具让人心情愉悦，代码也写得顺手。你用什么工具呢？</p>
    `
  }
];

// ===== 主题管理 =====
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// 从 localStorage 读取主题
const savedTheme = localStorage.getItem('blog-theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('blog-theme', next);
});

// ===== 路由管理 =====
const app = document.getElementById('app');

function render() {
  const hash = location.hash || '#/';
  app.innerHTML = '';

  if (hash === '#/' || hash === '#') {
    renderHome();
  } else if (hash === '#/about') {
    renderAbout();
  } else if (hash.startsWith('#/post/')) {
    const id = hash.replace('#/post/', '');
    renderPost(id);
  } else {
    renderNotFound();
  }

  // 更新导航高亮
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === hash);
  });
}

// ===== 首页 =====
function renderHome() {
  const el = document.createElement('div');
  el.innerHTML = `
    <h1 class="page-title">📝 最新文章</h1>
    <div class="post-list">
      ${posts
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .map(post => `
          <a href="#/post/${post.id}" class="post-card">
            <h2 class="post-card-title">${post.title}</h2>
            <div class="post-card-meta">${formatDate(post.date)} · ${post.tags.map(t => `<span class="tag">${t}</span>`).join(' ')}</div>
            <p class="post-card-excerpt">${post.excerpt}</p>
          </a>
        `).join('')}
    </div>
  `;
  app.appendChild(el);
}

// ===== 文章详情 =====
function renderPost(id) {
  const post = posts.find(p => p.id === id);

  if (!post) {
    renderNotFound();
    return;
  }

  const el = document.createElement('div');
  el.className = 'post-detail';
  el.innerHTML = `
    <a href="#/" class="back-link">← 返回首页</a>
    <div class="post-detail-header">
      <h1 class="post-detail-title">${post.title}</h1>
      <div class="post-detail-meta">
        <span>${formatDate(post.date)}</span>
        <span>${post.tags.map(t => `<span class="tag">${t}</span>`).join(' ')}</span>
      </div>
    </div>
    <div class="post-detail-body">${post.body}</div>
  `;
  app.appendChild(el);
}

// ===== 关于页面 =====
function renderAbout() {
  const el = document.createElement('div');
  el.className = 'about-section';
  el.innerHTML = `
    <h1>👋 关于我</h1>
    <p>你好！我是 <strong>Blogger</strong>，一名热爱技术和写作的开发者。</p>
    <p>这个博客是我在 2026 年搭建的个人空间，用来记录学习心得、技术笔记和生活感悟。</p>
    <p>除了写代码，我还喜欢 <strong>读书</strong>、<strong>摄影</strong> 和 <strong>喝咖啡</strong> ☕。</p>
    <p>如果你有任何想交流的，欢迎通过下面的方式联系我：</p>
    <ul>
      <li>📧 Email：hello@example.com</li>
      <li>🐙 GitHub：github.com/example</li>
    </ul>
    <p style="margin-top:2rem;">感谢来访！祝你今天开心。</p>
  `;
  app.appendChild(el);
}

// ===== 404 =====
function renderNotFound() {
  const el = document.createElement('div');
  el.className = 'empty-state';
  el.innerHTML = `
    <div class="empty-icon">🔍</div>
    <h2>页面未找到</h2>
    <p style="margin-top:0.5rem;">你访问的页面不存在，<a href="#/" style="color:var(--accent)">返回首页</a></p>
  `;
  app.appendChild(el);
}

// ===== 工具函数 =====
function formatDate(dateStr) {
  const d = new Date(dateStr);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  return `${year} 年 ${month} 月 ${day} 日`;
}

// ===== 启动 =====
window.addEventListener('hashchange', render);
render();
