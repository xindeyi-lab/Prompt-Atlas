# 一词 · Prompt Atlas

**用自己的话，找到专业的说法。**　·　新的一 出品

「一词」是一份开源的专业提示词图鉴。想让露营椅清楚、后面的松林虚一点？搜「把背景拍虚」，就能找到「景深」。对照图解和例句，看看怎么向 AI 说明对焦在哪里、哪些地方要虚化。

也可以试试「只改衣服颜色」和「声音先出来」，分别找到图片编辑里的「蒙版」和视频剪辑里的「声音先入」。

[在线使用](https://xindeyi-lab.github.io/Prompt-Atlas/)　·　[下载离线图鉴](https://github.com/xindeyi-lab/Prompt-Atlas/releases/latest/download/index.html)　·　[阅读手册](HANDBOOK.md)　·　[参与维护](CONTRIBUTING.md)

**图解版**　点开词条即可放大图解。小说、修辞和诗歌词条用文段示范，其余词条都配有图形。首页显示最新收录总数。

![一词 · Prompt Atlas 首页，展示日常用语搜索、专业目录和图解卡片](preview.png)

## 一张卡片学什么

以视频剪辑里的「声音先入」为例。橙色音轨在画面切换前就开始了。

![声音先入的声画时间轴](figures/63.svg)

**日常说法**　还在隧道里时，就想先听到海浪声。

**专业说法**　火车穿过隧道，第 4 秒切到海岸。用**声音先入**做转场，让海浪声提前半秒出现，标出两个切点。

**效果示例**　3.5 秒时画面还在隧道里，浪声已经响起。第 4 秒海面出现，观众才看到声音的来处。

切换到「人物访谈」场景，画面停在空舞台，演员先开口。等她说到「我忘了第一句」，镜头才切到她的脸。

## 使用

- 打开[在线图鉴](https://xindeyi-lab.github.io/Prompt-Atlas/)，也可以下载 `index.html` 在浏览器中离线使用。收藏保存在当前浏览器中。
- 搜口语需求、中文术语、英文名称或原专题名。点卡片看图解，绿色高亮标出起作用的词。
- 专业目录按需要逐层展开，不限层数。选中任何一级都能浏览整个分支。比如从「图像与摄影 → 图片编辑」找「局部修图」或「图层混合」。点词条顶部的路径可返回任一上级。
- 切换场景，对照两种说法。点击「复制提示词」只复制专业说法。点击「改写」可在当前卡片里改动文字。
- 「每日上新」按收录日期浏览。

在线图鉴随 main 分支更新。每天收录 50 条，跨五个专业各抽测一条。[专题扩充](collections/) 单独归档，和日更一起进入专业目录与搜索结果。[抽测记录](reviews/) 包含模型回答和核验结果。创作软件类抽测的是操作方案。

要离线查看最新内容，打开 [index.html](index.html) 并点击「Download raw file」。单个 HTML 已内嵌全部图形。离线阅读 Markdown 可下载[带图手册压缩包](https://github.com/xindeyi-lab/Prompt-Atlas/releases/latest/download/Prompt-Atlas-handbook.zip)，解压后让手册和 `figures` 目录放在一起。各版离线文件见 [Releases](https://github.com/xindeyi-lab/Prompt-Atlas/releases)。

## 构建

使用 Python 3.10+ 和 Node.js 18+ 运行 `python3 build.py`。运行含桌面与移动端的检查需要安装 Google Chrome 和 Playwright。

```sh
python3 -m pip install playwright
python3 build.py --check
```

[MIT License](LICENSE) 适用于项目原创代码、插图和自编内容。
