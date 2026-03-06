import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

/**
 * Define the major sections of your vault here.
 * These are the top-level folders that will be used for "Scoped Sidebar" filtering.
 * 在这里定义你的知识库大类目录。这些是用于“分区侧边栏”过滤的一级文件夹名。
 *
 * This constant is extracted to improve code reusability and maintainability across different layouts.
 * 提取此常量是为了提高代码在不同布局之间的复用性和可维护性。
 */
/**
 * Shared components are those that are present on all pages.
 * 共享组件：出现在所有页面上的通用组件（如 Head, Header, Footer）。
 */
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(), // 包含元数据、样式和脚本的 HTML <head> 部分
  header: [],             // 页面顶部的占位（目前为空）
  afterBody: [],          // 页面正文结束后的占位（目前为空）
  footer: Component.Footer({ // 页面底部的页脚
    links: {
      GitHub: "https://github.com/systemcaller",
      "Home Web": "https://systemcaller.online",
    },
  }),
}

/**
 * Components for single content pages (e.g., a single note).
 * 内容页布局：定义具体笔记页面的显示结构。负责渲染具体的笔记页面。
 */
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.Landing(),       // Socratica 风格卡片首页（仅在 index 渲染）
    Component.ConditionalRender({
      component: Component.ArticleTitle(), // 文章标题
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(), // 内容元数据
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.TagList(), // 标签列表
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
  ],
  left: [
    Component.ConditionalRender({
      component: Component.PageTitle(), // 网站标题/Logo
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.MobileOnly(Component.Spacer()),
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.Flex({
        components: [
          {
            Component: Component.Search(),
            grow: true,
          },
          { Component: Component.Darkmode() },
          { Component: Component.ReaderMode() },
        ],
      }),
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.Explorer({
        folderClickBehavior: "collapse",
        folderDefaultState: "collapsed",
        useSavedState: true,
        order: ["map", "filter", "sort"],
        
        /**
         * IMPORTANT: These functions are stringified and executed in the browser.
         * They CANNOT reference variables outside their scope (no closures).
         * 重要提示：这些函数会被字符串化并在浏览器执行。它们不能引用外部变量（闭包失效）。
         * 因此，配置常量必须在函数内部声明。
         */
        mapFn: (node) => {
          const EXPLORER_HIDE = "blogs"; // 想要隐藏的顶级文件夹名
          
          if (node.displayName) {
            node.displayName = node.displayName.replace(/^\d+-/, "")
          }

          const blogsIdx = node.children.findIndex((child) => 
            child.slugSegment.toLowerCase() === EXPLORER_HIDE
          )
          if (blogsIdx !== -1) {
            const blogsNode = node.children[blogsIdx]
            node.children.splice(blogsIdx, 1, ...blogsNode.children)
          }
        },

        filterFn: (node) => {
          const EXPLORER_EXCLUDE = ["04-assets", "private", "templates"];
          const EXPLORER_SECTIONS = ["00-vault", "01-flow", "02-knowledge", "03-output", "maintenance", "demo-days", "first", "second"];

          if (EXPLORER_EXCLUDE.includes(node.slugSegment.toLowerCase())) return false

          if (typeof window !== "undefined") {
            const path = window.location.pathname.toLowerCase()
            if (path !== "/" && path !== "") {
              const currentSection = EXPLORER_SECTIONS.find(s => path.includes(s.toLowerCase()))
              if (currentSection) {
                return node.slug.toLowerCase().includes(currentSection)
              }
            }
          }
          return true
        },
      }),
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
  ],
  right: [
    Component.ConditionalRender({
      component: Component.Graph(),
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: (page) => page.fileData.slug !== "index" && page.fileData.slug !== "",
    }),
  ],
}

/**
 * Layout configuration for list pages (e.g., tags or folder indexes).
 * 列表页布局：例如列表页或文件夹页面。
 */
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta()
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      order: ["map", "filter", "sort"],
      mapFn: (node) => {
        const EXPLORER_HIDE = "blogs";
        if (node.displayName) {
          node.displayName = node.displayName.replace(/^\d+-/, "")
        }
        const blogsIdx = node.children.findIndex((child) => 
          child.slugSegment.toLowerCase() === EXPLORER_HIDE
        )
        if (blogsIdx !== -1) {
          const blogsNode = node.children[blogsIdx]
          node.children.splice(blogsIdx, 1, ...blogsNode.children)
        }
      },
      filterFn: (node) => {
        const EXPLORER_EXCLUDE = ["04-assets", "private", "templates"];
        const EXPLORER_SECTIONS = ["00-vault", "01-flow", "02-knowledge", "03-output", "maintenance", "demo-days", "first", "second"];

        if (EXPLORER_EXCLUDE.includes(node.slugSegment.toLowerCase())) return false

        if (typeof window !== "undefined") {
          const path = window.location.pathname.toLowerCase()
          if (path !== "/" && path !== "") {
            const currentSection = EXPLORER_SECTIONS.find(s => path.includes(s.toLowerCase()))
            if (currentSection) {
              return node.slug.toLowerCase().includes(currentSection)
            }
          }
        }
        return true
      },
    }),
  ],
  right: [],
}
