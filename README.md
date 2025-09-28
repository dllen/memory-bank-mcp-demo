# Flappy Bird 游戏项目

一个基于HTML5 Canvas的Flappy Bird游戏实现，具有完整的游戏机制、难度系统和排行榜功能。

## 🎮 游戏特性

- **流畅的游戏体验** - 基于HTML5 Canvas的高性能渲染
- **智能难度系统** - 三种难度级别（简单、中等、困难）
- **物理引擎** - 真实的重力和跳跃物理
- **碰撞检测** - 精确的碰撞检测系统
- **排行榜系统** - 本地存储的高分记录
- **响应式设计** - 适配不同屏幕尺寸
- **无障碍支持** - 完整的ARIA标签和键盘支持

## 🚀 快速开始

### 环境要求
- 现代浏览器（支持HTML5 Canvas）
- 本地HTTP服务器（推荐）

### 安装和运行

1. **克隆项目**
```bash
git clone <repository-url>
cd memory-bank-demo
```

2. **启动本地服务器**
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx http-server

# 或使用Live Server扩展（推荐）
```

3. **打开游戏**
在浏览器中访问 `http://localhost:8000`

## 🎯 游戏控制

- **空格键** - 让小鸟跳跃
- **鼠标点击** - 让小鸟跳跃
- **难度选择** - 使用顶部下拉菜单选择难度

## 🏗️ 项目结构

```
memory-bank-demo/
├── index.html              # 主HTML文件
├── styles.css              # 样式文件
├── src/
│   ├── main.js            # 主入口文件
│   └── modules/
│       ├── Bird.js        # 小鸟类
│       ├── GameController.js # 游戏控制器
│       ├── PipeManager.js   # 水管管理器
│       ├── Renderer.js      # 渲染器
│       └── Leaderboard.js   # 排行榜系统
├── memory-bank/           # Memory Bank文档
│   ├── projectbrief.md
│   ├── techContext.md
│   ├── productContext.md
│   ├── systemPatterns.md
│   ├── activeContext.md
│   └── progress.md
├── Memory_Bank_教程.md    # Memory Bank教程
├── Memory_Bank_MCP_教程.md # Memory Bank MCP教程
└── README.md              # 项目说明
```

## 🛠️ 技术栈

- **HTML5** - 页面结构和Canvas元素
- **CSS3** - 样式和动画
- **JavaScript ES6+** - 游戏逻辑和模块化架构
- **Canvas API** - 2D图形渲染
- **LocalStorage** - 本地数据存储

## 🎨 架构设计

### 模块化架构
项目采用模块化的JavaScript架构，每个功能都有独立的模块：

- **GameController** - 游戏主控制器，管理游戏状态和循环
- **Bird** - 小鸟类，处理物理和动画
- **PipeManager** - 水管管理器，处理障碍物生成和碰撞
- **Renderer** - 渲染器，处理所有图形绘制
- **Leaderboard** - 排行榜系统，管理分数存储

### 设计模式
- **模块模式** - 每个功能模块独立
- **观察者模式** - 事件驱动的游戏循环
- **策略模式** - 不同难度的游戏策略

## 🎮 游戏机制

### 物理系统
- **重力** - 持续向下的重力加速度
- **跳跃** - 向上的瞬时速度
- **最大下降速度** - 限制下降速度

### 碰撞检测
- **精确碰撞** - 基于矩形边界的碰撞检测
- **边界检测** - 地面和天花板碰撞
- **水管碰撞** - 与障碍物的碰撞检测

### 难度系统
- **简单模式** - 较慢的水管速度和较长的生成间隔
- **中等模式** - 平衡的游戏体验
- **困难模式** - 快速的水管速度和较短的生成间隔

## 🏆 排行榜系统

### 功能特性
- **本地存储** - 使用LocalStorage保存数据
- **难度分类** - 按难度分别记录分数
- **排名显示** - 显示前10名分数
- **数据管理** - 支持清除所有分数

### 数据结构
```javascript
{
  playerName: "玩家名称",
  score: 分数,
  difficulty: "难度",
  timestamp: "时间戳",
  date: "日期"
}
```

## 🎨 视觉效果

### 图形设计
- **渐变背景** - 天空蓝色渐变
- **小鸟设计** - 黄色矩形小鸟，带眼睛和嘴巴
- **水管设计** - 绿色水管，带边框和装饰
- **UI设计** - 现代化的用户界面

### 动画效果
- **小鸟旋转** - 根据速度动态旋转
- **平滑移动** - 60FPS的流畅动画
- **过渡效果** - 界面切换动画

## 🔧 开发特性

### 代码质量
- **ES6+语法** - 现代JavaScript特性
- **模块化设计** - 清晰的代码组织
- **错误处理** - 完善的错误处理机制
- **性能优化** - 高效的渲染和更新循环

### 可维护性
- **清晰的注释** - 详细的代码注释
- **模块化架构** - 易于扩展和维护
- **标准化代码** - 一致的代码风格

## 📚 Memory Bank 集成

这个项目展示了如何使用Memory Bank来管理AI编程助手的上下文：

### Memory Bank 文件
- **projectbrief.md** - 项目基本信息
- **techContext.md** - 技术实现细节
- **productContext.md** - 产品功能描述
- **systemPatterns.md** - 代码模式和设计原则
- **activeContext.md** - 当前开发状态
- **progress.md** - 开发进度记录

### 使用价值
- **上下文连续性** - AI助手能够记住项目历史
- **减少重复对话** - 避免重复解释项目结构
- **提高开发效率** - 更准确的代码建议

## 🚀 部署

### 本地部署
1. 克隆项目到本地
2. 启动HTTP服务器
3. 在浏览器中访问

### 在线部署
项目可以部署到任何支持静态文件的托管服务：
- GitHub Pages
- Netlify
- Vercel
- 任何静态文件服务器

## 🤝 贡献

欢迎贡献代码和建议！

### 贡献方式
1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 发起 Pull Request

### 开发指南
- 遵循现有的代码风格
- 添加必要的注释
- 测试新功能
- 更新文档

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- 感谢所有贡献者
- 感谢开源社区的支持
- 感谢Memory Bank项目的启发

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 创建 Issue
- 发送邮件
- 提交 Pull Request

---

**享受游戏！** 🎮✨
