# CampusDataVision

中文名：校园数据可视化大屏

## 项目简介

CampusDataVision 是一个从零开发的校园数据可视化大屏项目，用于展示校园访问、教室使用、图书馆入馆、校园能耗、学院活动和校园运行状态等信息。

项目采用 HTML、CSS、JavaScript 和 ECharts CDN 实现，不依赖复杂构建工具，适合课堂展示、汇报和后续托管。

## 功能模块

- 顶部标题栏：展示英文项目名、中文项目名和当前日期时间
- 核心指标卡片：展示今日访问人数、教室使用率、图书馆入馆人数、校园能耗指数
- 折线图：展示一周校园访问人数趋势
- 柱状图：展示各学院活动数量
- 饼图：展示校园资源使用占比
- 雷达图：展示校园运行状态综合评估
- 信息区：展示今日待办、运行状态、数据更新时间和项目说明

## 技术栈

- HTML
- CSS
- JavaScript
- ECharts CDN

使用 CDN 加载 ECharts，打开页面时需要联网。

## 运行方式

方法一：直接用浏览器打开

```bash
open index.html
```

方法二：使用 Python 启动本地静态服务

```bash
python3 -m http.server 8000
```

然后在浏览器访问：

```text
http://localhost:8000
```

## 项目结构

```text
data-visualization-dashboard/
├── .gitignore
├── README.md
├── dashboard.js
├── index.html
└── style.css
```

## 数据说明

当前页面使用模拟数据，用于展示校园数据可视化大屏的页面结构、图表样式和汇报效果。后续如有真实数据源要求，可替换 `dashboard.js` 中的模拟数据。

## 课堂作业说明

本项目用于小学期生产实习下午直播的数据可视化大屏任务，目标是从 0 到 1 独立开发一个可运行、可展示的数据可视化大屏项目。

## 后续提交方式

可根据老师要求提交 GitHub 链接、截图或现场展示。
