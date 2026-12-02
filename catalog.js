// 课程可视化知识库索引清单
// 新增可视化页面时，将条目追加到数组顶部（最新优先）即可自动在主页展示。
window.VIZ_CATALOG = [
  {
    id: "rb-b-tree-playground",
    title: "红黑树与 B-树手动增删实验室",
    week: "第11周",
    category: "高级数据结构",
    algorithms: ["红黑树", "B-树 (3/4/5阶)", "双红/双黑修正", "上溢分裂/下溢合并"],
    tags: ["高级搜索树", "手动实践", "RR-1/RR-2", "BB-1/2/3", "solveOverflow"],
    summary: "支持自定义批量数据建树与手动插入、删除任意元素，单步演练红黑树双红/双黑修正与 m 阶 B-树的上溢分裂、旋转借键与下溢合并。",
    file: "./visualizations/rb-b-tree-playground.html",
    source: "第11周-高级搜索树2-B-树.pdf",
    updatedAt: "2026-12-02"
  },
  {
    id: "avl-rotation-34",
    title: "AVL 失衡判定与 3+4 重构",
    week: "第09周",
    category: "树与二叉树",
    algorithms: ["LL / RR 单旋", "LR / RL 双旋", "3+4 重构"],
    tags: ["AVL 树", "平衡因子", "zig / zag", "connect34", "课件第49页原题"],
    summary: "基于《第09周-二叉搜索树》课件，可视化讲解如何通过 g→p→v 方向秒判单双旋及类型，演示统一 3+4 重构与第 49 页删除 27 思考题实战。",
    file: "./visualizations/avl-rotation-34.html",
    source: "第09周-二叉搜索树.pdf",
    updatedAt: "2026-12-02"
  },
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
  },
  {
    id: "biconnected-components",
    title: "双连通分量实验室",
    week: "第08周",
    category: "图论",
    algorithms: ["V-BCC", "E-BCC", "Tarjan"],
    tags: ["割点", "桥", "DFS 树", "无向图"],
    summary: "交互演示无向图的点双连通分量（V-BCC）、边双连通分量（E-BCC）以及割点与桥的判定过程。",
    file: "./visualizations/biconnected-components.html",
    source: "第08周-图-双连通分量.pdf",
    updatedAt: "2026-11-30"
  },
  {
    id: "shortest-path",
    title: "最短路径实验室",
    week: "第08周",
    category: "图论",
    algorithms: ["PFS", "Dijkstra", "Floyd–Warshall"],
    tags: ["松弛操作", "优先搜索", "动态规划", "带权图"],
    summary: "单步对比优先级搜索（PFS）、Dijkstra 单源最短路径与 Floyd–Warshall 全源最短路径的距离表更新过程。",
    file: "./visualizations/shortest-path.html",
    source: "第08周-图-最短路径.pdf",
    updatedAt: "2026-11-30"
  },
  {
    id: "graph-search",
    title: "图搜索实验室",
    week: "第07周",
    category: "图论",
    algorithms: ["BFS", "DFS", "拓扑排序"],
    tags: ["搜索树", "队列", "栈", "DAG"],
    summary: "可视化展示广度优先搜索（BFS）、深度优先搜索（DFS）的遍历序列、搜索树形态及有向无环图拓扑排序。",
    file: "./visualizations/graph-search.html",
    source: "第07周-图.pdf",
    updatedAt: "2026-11-30"
  },
  {
    id: "huffman-coding",
    title: "哈夫曼编码实验室",
    week: "第07周",
    category: "树与二叉树",
    algorithms: ["Huffman"],
    tags: ["最优二叉树", "前缀编码", "贪心算法", "带权路径长度"],
    summary: "支持自定义输入文本，动态演示字符频次统计、哈夫曼树自底向上合并构造与二进制前缀编码生成。",
    file: "./visualizations/huffman-coding.html",
    source: "第07周-Huffman编码.pdf",
    updatedAt: "2026-11-30"
  },
  {
    id: "binary-tree-traversal",
    title: "二叉树遍历实验室",
    week: "第06周",
    category: "树与二叉树",
    algorithms: ["先序遍历", "中序遍历", "后序遍历"],
    tags: ["递归", "二叉树", "伪代码对照"],
    summary: "单步追踪二叉树的先序、中序、后序遍历访问顺序，并同步高亮对应伪代码执行位置。",
    file: "./visualizations/binary-tree-traversal.html",
    source: "第06周-二叉树.pdf",
    updatedAt: "2026-11-30"
  }
];
