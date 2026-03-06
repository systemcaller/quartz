import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const ArticleTitle: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  let title = fileData.frontmatter?.title
  if (title) {
    // 隐藏标题前的数字和连字符前缀
    title = title.toString().replace(/^\d+-/, "")
    return <h1 class={classNames(displayClass, "article-title")}>{title}</h1>
  } else {
    return null
  }
}

ArticleTitle.css = `
.article-title {
  margin: 2rem 0 0 0;
  display: none !important;
}
`

export default (() => ArticleTitle) satisfies QuartzComponentConstructor
