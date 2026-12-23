# 梯子推荐（tizitui.top）纯静态 HTML 网站

全站采用 **纯 HTML + 原生 CSS + 极轻量原生 JS** 编写，**无任何构建器、无 Node/npm 依赖、无重型 JS 框架**。所有 CSS、JS、图片与站内页面跳转链接均严格使用 **标准相对路径**（如 `css/style.css`、`../css/style.css`、`recommend/index.html`、`../index.html`），确保：

- **本地直接双击 `index.html`（`file://` 协议）** 即可完美加载样式、图片、菜单、搜索与跳转；
- **上传到任意服务器或静态托管平台** 后同样直接可用、秒开加载。

## 目录结构

```text
tizitui.top/
├── index.html                    # 首页
├── 404.html                      # 404 错误页面
├── robots.txt                    # 搜索引擎抓取规则
├── sitemap.xml                   # 站点地图
├── css/
│   └── style.css                 # 全站轻量原生响应式样式
├── js/
│   ├── main.js                   # 移动端菜单开关
│   └── search-data.js            # 站内搜索索引（兼容 file://，无需 fetch）
├── images/                       # 本地 SVG 图标与配图
├── templates/
│   └── article-template.html     # 新增文章纯 HTML 模板
├── recommend/index.html          # 机场推荐
├── ranking/index.html            # 机场排行
├── reviews/                      # 机场测评列表与详情页
├── knowledge/                    # 知识库列表与详情页
├── tutorials/                    # 使用教程列表与详情页
├── blog/                         # 博客列表、分页（page-2.html）与详情页
├── tags/index.html               # 标签索引
├── search/index.html             # 本地站内搜索
├── about/index.html              # 关于本站
├── contact/index.html            # 联系我们
└── privacy/index.html            # 隐私说明
```

## 相对路径规范

- 根目录页面（`index.html`、`404.html`）使用 `css/style.css`、`js/main.js`、`images/...`、`recommend/index.html` 等相对路径。
- 一级子目录页面（如 `recommend/index.html`、`blog/beginner-airport-selection-guide.html`）使用 `../css/style.css`、`../js/main.js`、`../images/...`、`../index.html` 等相对路径。
- **严禁**在任何 `href`、`src`、`action` 或 CSS `url()` 中使用以 `/` 开头的根绝对路径。

## 预览与部署

- **本地预览**：直接双击 `index.html` 即可在浏览器中完整浏览（包括站内搜索）。
- **线上部署**：将整个目录直接上传到 Cloudflare Pages（无需填写构建命令，输出目录填 `.`）、GitHub Pages、Vercel 或 Nginx 站点根目录 `/var/www/tizitui.top` 即可。

## 新增文章与维护

1. 复制 `templates/article-template.html` 到对应栏目目录（如 `blog/`、`reviews/`、`knowledge/`、`tutorials/`）。
2. 修改 `<title>`、`meta description`、`canonical`、正文内容、目录链接与配图 `alt`。
3. 同步在对应栏目 `index.html` 添加文章卡片，并在 `js/search-data.js` 与 `sitemap.xml` 中追加一条记录。
