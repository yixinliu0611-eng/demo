// 课程可视化知识库索引清单
// 新增可视化页面时，将条目追加到数组顶部（最新优先）即可自动在主页展示。
window.VIZ_CATALOG = [
  {
    id: "mst-algorithms",
    title: "最小生成树（MST）多算法对比",
    week: "第09周",
    category: "图论",
    algorithms: ["Prim", "Kruskal", "Borůvka"],
    tags: ["贪心算法", "割性质", "并查集", "最小生成森林"],
    summary: "基于课件八节点路网与多种典型带权无向图，同屏对照 Prim、Kruskal 与 Borůvka 三种最小生成树算法的选边过程、数据结构状态与复杂度。",
    file: "./visualizations/mst-algorithms.html",
    source: "第09周-图-最小生成树.pdf",
    updatedAt: "2026-11-30"
  }
];
