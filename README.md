# Z 同学的创意网页实验室

这里收录我的交互网页教程源码。下载到电脑上，就能一边体验一边改代码。

## 01 · NOËL 圣诞水晶球

挑一颗星星挂上去，再点一下月亮，看看白天的水晶球。你还可以把同一组摆件装进玻璃钟罩或复古电视里。

| 星夜 | 白天 |
| :---: | :---: |
| [![深蓝星空下的水晶球与八角星](NOEL/previews/night.png)](NOEL/previews/night.png) | [![白天的水晶球与彩玻璃爱心](NOEL/previews/day.png)](NOEL/previews/day.png) |

### 怎样打开

1. 在仓库首页点击绿色 **Code** 按钮，选择 **Download ZIP**。
2. 解压整个压缩包，打开 **NOEL** 文件夹。
3. 双击 **index.html**，用 Chrome、Edge 或 Safari 打开。图片和代码都在本地，无需安装工具或启动服务器。

### 试试这些操作

- 点击或拖动下方的摆件放入场景，再点一次就能移除。
- 在右侧选择容器，或按 ← 和 → 切换。
- 按 **N** 切换昼夜，按 **R** 重播，按 **Esc** 清空。

### 从哪里改起

在 [app.js](NOEL/app.js) 中搜索 `Merry` 和 `Christmas`，把两行祝福语换成自己的，保存后刷新浏览器。想研究动画，可以从 `lighting`（昼夜切换）和 `toggleItem`（摆件选择）读起。

[网页入口](NOEL/index.html) · [样式](NOEL/style.css) · [图片素材](NOEL/assets) · [换图说明](NOEL/README.txt)
