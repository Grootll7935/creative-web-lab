NOËL  ｜  圣诞交互网页
Ztongxue · 创意网页教程

打开网页
先把整个压缩包解压到电脑上，打开 NOEL 文件夹，双击 index.html。
如果系统询问打开方式，选 Chrome、Edge 或 Safari。无需安装 Codex 或启动服务器。
请保留文件夹结构，单独移动 index.html 会导致图片和交互无法加载。

试试看
点击或拖动底部的摆件，再点一次可移除。右侧可切换水晶球、玻璃钟罩和复古电视。
按 N 切换昼夜，左右方向键切换容器，按 R 重播，按 Esc 清空摆件。

修改源码
用 VS Code 打开整个 NOEL 文件夹，修改后保存并刷新浏览器。
index.html  网页入口。搜索 <title> 可以改浏览器标签名。
style.css  页面布局、画布比例和控件样式。
app.js  页面绘制与交互。搜索 Merry 和 Christmas 修改画面上的两行祝福语。
        skyPaint 绘制背景，lighting 控制昼夜切换，toggleItem 处理摆件选择。
assets/containers.png  三款容器的原图。
assets/ornaments.png  十五件彩玻璃摆件的原图。

换图时尽量沿用原图尺寸、物件位置和轮廓。如果改变了排布，请同步调整 app.js 里的 map、inside 和 prepare() 中的裁切参数。
