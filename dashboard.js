const currentTimeEl = document.getElementById("currentTime");
const updateTimeEl = document.getElementById("updateTime");

const chartThemeText = "#dbeafe";
const axisText = "#94a3b8";
const splitLine = "rgba(148, 163, 184, 0.16)";

function formatDateTime(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function updateClock() {
  const now = new Date();
  currentTimeEl.textContent = formatDateTime(now);
  updateTimeEl.textContent = `数据更新时间：${formatDateTime(now)}`;
}

function createChart(id) {
  return echarts.init(document.getElementById(id));
}

const visitTrendChart = createChart("visitTrendChart");
const collegeActivityChart = createChart("collegeActivityChart");
const resourceUsageChart = createChart("resourceUsageChart");
const operationRadarChart = createChart("operationRadarChart");

visitTrendChart.setOption({
  color: ["#38bdf8", "#22c55e"],
  tooltip: { trigger: "axis" },
  legend: {
    top: 0,
    right: 8,
    textStyle: { color: chartThemeText }
  },
  grid: {
    left: 44,
    right: 22,
    top: 46,
    bottom: 34
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    axisLine: { lineStyle: { color: axisText } },
    axisLabel: { color: axisText }
  },
  yAxis: {
    type: "value",
    axisLabel: { color: axisText },
    splitLine: { lineStyle: { color: splitLine } }
  },
  series: [
    {
      name: "校门访问",
      type: "line",
      smooth: true,
      areaStyle: { opacity: 0.14 },
      data: [14200, 15680, 17120, 18426, 17890, 13240, 11980]
    },
    {
      name: "系统访问",
      type: "line",
      smooth: true,
      areaStyle: { opacity: 0.1 },
      data: [9800, 11240, 13580, 15100, 14620, 10860, 9360]
    }
  ]
});

collegeActivityChart.setOption({
  color: ["#60a5fa"],
  tooltip: { trigger: "axis" },
  grid: {
    left: 36,
    right: 18,
    top: 20,
    bottom: 58
  },
  xAxis: {
    type: "category",
    data: ["计算机", "材料", "机械", "经管", "自动化", "外语"],
    axisLine: { lineStyle: { color: axisText } },
    axisLabel: {
      color: axisText,
      interval: 0
    }
  },
  yAxis: {
    type: "value",
    axisLabel: { color: axisText },
    splitLine: { lineStyle: { color: splitLine } }
  },
  series: [
    {
      name: "活动数量",
      type: "bar",
      barWidth: 22,
      data: [34, 22, 28, 19, 26, 16]
    }
  ]
});

resourceUsageChart.setOption({
  color: ["#38bdf8", "#22c55e", "#f59e0b", "#a78bfa", "#f472b6"],
  tooltip: { trigger: "item" },
  legend: {
    bottom: 0,
    textStyle: { color: chartThemeText }
  },
  series: [
    {
      name: "资源使用",
      type: "pie",
      radius: ["40%", "68%"],
      center: ["50%", "44%"],
      label: {
        color: chartThemeText,
        formatter: "{b}\n{d}%"
      },
      data: [
        { value: 32, name: "教室" },
        { value: 24, name: "图书馆" },
        { value: 18, name: "实验室" },
        { value: 15, name: "体育场馆" },
        { value: 11, name: "宿舍区" }
      ]
    }
  ]
});

operationRadarChart.setOption({
  color: ["#22c55e"],
  tooltip: {},
  radar: {
    radius: "66%",
    indicator: [
      { name: "教学", max: 100 },
      { name: "安防", max: 100 },
      { name: "能耗", max: 100 },
      { name: "服务", max: 100 },
      { name: "网络", max: 100 }
    ],
    axisName: { color: chartThemeText },
    splitLine: { lineStyle: { color: splitLine } },
    splitArea: {
      areaStyle: {
        color: ["rgba(34, 197, 94, 0.06)", "rgba(56, 189, 248, 0.04)"]
      }
    },
    axisLine: { lineStyle: { color: splitLine } }
  },
  series: [
    {
      name: "运行状态",
      type: "radar",
      areaStyle: { opacity: 0.22 },
      data: [
        {
          value: [88, 92, 82, 86, 90],
          name: "综合指数"
        }
      ]
    }
  ]
});

window.addEventListener("resize", () => {
  visitTrendChart.resize();
  collegeActivityChart.resize();
  resourceUsageChart.resize();
  operationRadarChart.resize();
});

updateClock();
window.setInterval(updateClock, 1000);
