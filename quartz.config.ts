import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 配置
 *
 * 更多信息请参阅 https://quartz.jzhao.xyz/configuration
 */
const config: QuartzConfig = {
  configuration: {
    // 网站标题
    pageTitle: "SystemCaller",
    // 网站标题后缀（显示在浏览器标签页上的附加文本）
    pageTitleSuffix: "",
    // 是否启用 SPA（单页面应用）模式，开启后页面切换更流畅
    enableSPA: true,
    // 是否启用悬浮预览，鼠标悬停在链接上时显示内容预览12
    enablePopovers: true,
    // 分析工具配置
    analytics: {
      provider: "plausible",
    },
    // 网站语言设置
    locale: "en-US",
    // 网站部署的基础 URL
    baseUrl: "systemcaller.online/quartz-obsidian",
    // 忽略的文件或文件夹模式
    ignorePatterns: [".claude", ".obsidian", ".trash", ".keep-the-rhythm","Dailly","Art"],
    // 默认日期类型：'created' (创建日期), 'modified' (修改日期), 或 'published' (发布日期)
    defaultDateType: "created",
    // 全局主题配置
    theme: {
      // 字体来源：'googleFonts' 或 'local'
      fontOrigin: "googleFonts",
      // 是否开启 CDN 缓存
      cdnCaching: true,
      // 字体族设置
      typography: {
        header: "Schibsted Grotesk", // 标题字体
        body: "Source Sans Pro",    // 正文字体
        code: "IBM Plex Mono",      // 代码块字体
      },
      // 颜色配色方案
      colors: {
        // 浅色模式
        lightMode: {
          light: "#faf8f8",         // 页面背景色
          lightgray: "#e5e5e5",     // 边框和次要背景色
          gray: "#b8b8b8",          // 文本链接和次要文本
          darkgray: "#4e4e4e",      // 正文文本
          dark: "#2b2b2b",          // 标题和重要文本
          secondary: "#284b63",     // 链接和强调色
          tertiary: "#84a59d",      // 悬停效果
          highlight: "rgba(143, 159, 169, 0.15)", // 背景高亮
          textHighlight: "#fff23688", // 文本搜索高亮
        },
        // 深色模式
        darkMode: {
          light: "#161618",
          lightgray: "#393639",
          gray: "#646464",
          darkgray: "#d4d4d4",
          dark: "#ebebec",
          secondary: "#7b97aa",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  // 插件系统配置
  plugins: {
    // 转换器插件：用于解析和处理内容（例如：Markdown 解析、公式渲染、元数据处理）
    transformers: [
      Plugin.FrontMatter(), // 解析文章顶部的 YAML 元数据（Frontmatter）
      Plugin.CreatedModifiedDate({ // 自动获取创建和修改日期
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({ // 代码块语法高亮
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }), // 支持 Obsidian 特有的 Markdown 语法
      Plugin.GitHubFlavoredMarkdown(), // 支持 GitHub 风格的 Markdown
      Plugin.TableOfContents(), // 生成目录数据
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }), // 处理链接并根据连接解析最短路径
      Plugin.Description(), // 自动生成页面的简短描述（用于 SEO）
      Plugin.Latex({ renderEngine: "katex" }), // 支持数学公式渲染
    ],
    // 过滤器插件：用于在构建前排除某些页面
    filters: [Plugin.RemoveDrafts()], // 排除标记为 draft (草稿) 的页面
    // 发射器插件：决定生成哪些文件（例如：HTML 页面、RSS、站点地图）
    emitters: [
      Plugin.AliasRedirects(), // 处理页面别名跳转
      Plugin.ComponentResources(), // 打包组件所需的资源文件（JS/CSS）
      Plugin.ContentPage(), // 生成正文 HTML 页面
      Plugin.FolderPage(), // 生成文件夹索引 HTML 页面
      Plugin.TagPage(), // 生成标签索引 HTML 页面
      Plugin.ContentIndex({ // 生成内容索引（用于搜索和 RSS）
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(), // 复制静态资源（图片等）
      Plugin.Static(), // 复制静态文件（如 robots.txt）
      Plugin.Favicon(), // 处理网站图标
      Plugin.NotFoundPage(), // 生成 404 错误页面
      // 启用自定义 Open Graph 图片生成（社交媒体预览图），注释掉可加快构建速度
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
