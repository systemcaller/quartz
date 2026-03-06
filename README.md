# SystemCaller Obsidian - Quartz 4 深度定制示例项目 (Example Project)

这是一个基于 **Quartz v4** 的深度定制示例项目，旨在作为一个**高度可配置的模板（Starter Template）**，提供给 Obsidian 用户直接克隆并快速构建属于自己的、具有 Socratica 风格美学的数字花园。

本项目已经解决了子目录部署、Obsidian 发布脚本稳定性、以及分区侧边栏等核心痛点，你可以直接在此基础上替换 `content/` 中的内容来快速上线。[访问示例网站](https://systemcaller.online/quartz-obsidian/)

---

## ✨ 核心特性

- 🎨 **Socratica 风格卡片首页**：重构了 Quartz 默认首页，引入了项目卡片导航，支持自定义颜色、编号描述及网格背景（Graph Paper）。
- 🔍 **分区感知的侧边栏 (Scoped Explorer)**：侧边栏会根据当前浏览的板块（如 Vault, Flow, Knowledge）自动过滤显示内容。进入某个分类后，左侧仅显示该分类下的笔记树。
- 🏗️ **目录层级平铺优化**：通过逻辑层级映射，自动隐藏了 Obsidian 库中常见的 `Blogs/` 等中间物理层级，生成的 UI 更加简洁直观。
- 🛡️ **隔离进程同步脚本**：针对 `npx quartz sync` 在 Obsidian 内部执行导致的编辑器闪退问题，采用了**孤儿进程剥离技术**，确保同步过程不干扰 Obsidian 的稳定性。
- 🌐 **完美的子目录部署支持**：深度适配了在 Nginx 子路径（如 `/quartz-obsidian/`）下的部署，解决了相对路径寻址冲突及 SPA 模式下的重定向 404 痛点。

---

## �️ 定制化指南 (Customization Guide)

本项目的目录结构与官方默认版本有所不同，为了让其他用户能够顺利适配自己的 Obsidian 仓库，请参考以下修改说明：

### 1. 适配你的目录结构 (Content Directory)

默认情况下，项目假设你的 Obsidian 库位于 `content/Blogs/` 之下。如果你的结构不同：

- **修改首页卡片**：在 `quartz/components/Landing.tsx` 中找到 `defaultCards`。
  - `folder`: 指向 `content/` 下的实际物理路径。**请务必以 `/` 结尾**（例如 `"MyNotes/ProjectA/"`），否则在子目录部署时会引发路径解析错误。
- **修改忽略模式**：在 `quartz.config.ts` 的 `ignorePatterns` 中添加你不想让 Quartz 编译的文件夹。
- **修改分区侧边栏**：在 `quartz.layout.ts` 中的 `Explorer` 组件。
  - `mapFn`: 自动剥离 "Blogs" 这一层级
  - `filterFn`: 自动匹配并过滤节点，仅保留属于当前板块的树
  - `EXPLORER_EXCLUDE`: 自动排除的文件夹
  - `EXPLORER_SECTIONS`: 自动包含的文件夹

### 2. 实现目录平铺 (Directory Flattening)

如果你想隐藏某个中间文件夹（例如 `Blogs/`），使 UI 看起来像平铺在根目录：

- **修改位置**：`quartz.layout.ts` 中的 `Explorer` 组件。
- **逻辑说明**：参考 `mapFn` 中的代码。
  ```typescript
  mapFn: (node) => {
    // 自动剥离 "Blogs" 这一层级
    const targetIdx = node.children.findIndex(
      (child) => child.slugSegment.toLowerCase() === "blogs",
    )
    if (targetIdx !== -1) {
      const targetNode = node.children[targetIdx]
      node.children.splice(targetIdx, 1, ...targetNode.children)
    }
    // 自动重命名：剥离前缀数字（如 00-Vault -> Vault）
    if (node.displayName) {
      node.displayName = node.displayName.replace(/^\d+-/, "")
    }
  }
  ```

### 3. 配置分区侧边栏 (Scoped Explorer)

为了让侧边栏只显示当前板块的内容：

- **修改位置**：`quartz.layout.ts` 中的 `filterFn`。
- **逻辑说明**：
  - `sections`: 定义你的板块关键字（对应 `content` 下的文件夹名，小写）。
  - 该逻辑会根据当前浏览器的 URL 自动匹配并过滤节点，仅保留属于当前板块的树。

---

## � 部署指南 (Nginx 子目录)

### 1. Quartz 配置 (`quartz.config.ts`)

```typescript
baseUrl: "yourdomain.com/notes", // 无协议，无末尾斜杠
```

### 2. Nginx 配置

```nginx
location /notes/ {
    root /var/www/site_root/; # 指向生成的 public 目录所在的父目录
    index index.html;
    # 核心：try_files 必须包含 $uri.html 以支持无后缀链接
    try_files $uri $uri.html $uri/ /notes/index.html;
}
```

---

## 📁 项目结构参考

```text
.
├── content/             # Obsidian 仓库挂载点
│   ├── index.md         # 站点入口
│   └── Blogs/           # 实际笔记目录（可在 layout.ts 中配置平铺/隐藏）
├── quartz/
│   ├── components/      # 重构后的 Landing(首页), PageTitle 等组件
│   └── styles/          # 包含 70% 居中布局覆盖逻辑的全局样式
├── quartz.config.ts     # 基础配置与插件链
└── quartz.layout.ts     # 核心组件排版与路径过滤逻辑
```

---

## 🤝 鸣谢

- 核心引擎：[Quartz v4](https://quartz.jzhao.xyz/)
- 设计灵感：[Socratica Toolbox](https://toolbox.socratica.info/)

---

## 📝 许可证

MIT License. 欢迎 Frok 并构建你自己的数字花园！
