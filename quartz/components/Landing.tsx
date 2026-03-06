import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/landing.scss"
import SearchFactory from "./Search"
import DarkmodeFactory from "./Darkmode"

interface FolderCard {
  title: string
  folder: string
  issue: string
  color: string
  desc: string
}

// 首页卡片配置，folder必须结尾带 / 否则其下的子目录和文件跳转都会出错
const defaultCards: FolderCard[] = [
  { title: "First", folder: "Blogs/First/", issue: "ISSUE First", color: "#6e94e8", desc: "简要描述" },
  { title: "Second", folder: "Blogs/Second/", issue: "ISSUE Second", color: "#a0b38d", desc: "简要描述" },
  //{ title: "Maintenance", folder: "Blogs/Maintenance/", issue: "ISSUE Maintenance", color: "#d6826d", desc: "简要描述" },
 // { title: "Demo Days", folder: "Blogs/Demo-Days/", issue: "ISSUE Demo Days", color: "#cf8ba3", desc: "简要描述" },
]

const Landing: QuartzComponent = (props: QuartzComponentProps) => {
  const { fileData, cfg } = props
  if (fileData.slug !== "index") {
    return null
  }

  // 计算基础路径（作为返回主站的参考，非强制路径前缀）
  const url = new URL(`https://${cfg.baseUrl ?? "systemcaller.online"}`)
  const basePath = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/"

  // 初始化子组件
  const Search = SearchFactory()
  const Darkmode = DarkmodeFactory()

  return (
    <div class="content-container">
      <p class="landing-header">
        Welcome to Home
      </p>
      <div class="subhead-wrapper">
        <p class="page-subhead">
          THIS IS A GUIDE • <a href={basePath} target="_blank">BACK TO MAIN SITE</a> • <a href="#" target="_blank">CONTRIBUTE</a> • <a href="#" target="_blank">CREDITS</a>
          <br/>
          这是一份指南 • 返回主页 • 投稿 • 鸣谢
        </p>
        <div class="tools">
          <Search {...props} />
          <Darkmode {...props} />
        </div>
      </div>

      <div class="issue-container">
        {defaultCards.map((card, index) => (
          <a href={card.folder} class="card-link">
            <div class={`card card-${index + 1}`}>
              <p class="card-title">{card.title}</p>
              <p class="card-subhead">ISSUE {(index + 1).toString().padStart(3, '0')} 第{(index + 1).toString().padStart(3, '0')}期</p>
              <p class="card-desc">{card.desc}</p>
            </div>
          </a>
        ))}
        <div class="card card-coming">
          <p class="card-title">Coming Soon 即将推出</p>
          <p class="card-subhead">Issue XXX 第 XXX 期</p>
          <p class="card-desc">敬请期待</p>
        </div>
        <div class="card card-coming">
          <p class="card-title">Coming Soon 即将推出</p>
          <p class="card-subhead">Issue XXX 第 XXX 期</p>
          <p class="card-desc">敬请期待</p>
        </div>
        <div class="card card-coming">
          <p class="card-title">Coming Soon 即将推出</p>
          <p class="card-subhead">Issue XXX 第 XXX 期</p>
          <p class="card-desc">敬请期待</p>
        </div>
        <div class="card card-coming">
          <p class="card-title">Coming Soon 即将推出</p>
          <p class="card-subhead">Issue XXX 第 XXX 期</p>
          <p class="card-desc">敬请期待</p>
        </div>

      </div>
    </div>
  )
}

Landing.css = style

export default (() => Landing) satisfies QuartzComponentConstructor
