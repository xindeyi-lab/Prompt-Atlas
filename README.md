# Prompt Atlas · 专业提示词图鉴

不知道该用哪个专业词？试着搜「把背景拍虚」「只改衣服颜色」或「声音先出来」。

[下载离线图鉴](https://github.com/babatuobao-bot/Prompt-Atlas/releases/latest/download/index.html)　·　[阅读手册](HANDBOOK.md)　·　[参与维护](CONTRIBUTING.md)

![图鉴首页](preview.png)

## 一张卡片学什么

以视频剪辑里的「声音先入」为例。

**日常说法**　还在隧道里时，就想先听到海浪声。

**专业说法**　火车穿过隧道，第 4 秒切到海岸。用**声音先入**做转场，让海浪声提前半秒出现，标出两个切点。

**效果示例**　3.5 秒时画面还在隧道里，浪声已经响起。第 4 秒海面出现，观众才看到声音的来处。

打开词条还能切换到舞台场景，看同一手法怎样先让观众听到演员的台词。

## 使用

- 下载 `index.html`，用浏览器打开。页面离线运行，收藏存放在当前浏览器中。
- 搜口语需求、中文术语或英文名称，也可以沿专业目录逐层展开。点卡片看图解，绿色高亮标出起作用的词。
- 切换场景，对照两种说法。点击「复制提示词」只复制专业说法。点击「改写」可在当前卡片里改动文字。
- 「组合示例」把多个术语放进同一项任务。「每日上新」按收录日期浏览。

首发快照见 [Releases](https://github.com/babatuobao-bot/Prompt-Atlas/releases)。日更内容见 main 分支的 [index.html](index.html)，可在文件页点击 Download raw file 下载。每批新增 50 条，跨五个专业各抽测一条，测试证据单独保存在 [reviews](reviews/)。

## 构建

使用 Python 3.10 或更高版本运行 `python3 build.py`。运行含桌面与移动端的检查需要安装 Google Chrome 和 Playwright。

```sh
python3 -m pip install playwright
python3 build.py --check
```

[MIT License](LICENSE) 适用于项目原创代码、插图和自编内容。
