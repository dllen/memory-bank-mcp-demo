# Memory Bank MCP 教程：使用MCP协议管理AI编程助手上下文

## 什么是 Memory Bank MCP？

Memory Bank MCP (Model Context Protocol) 是一个基于MCP协议的Memory Bank实现，允许AI编程助手通过标准化的协议来管理和访问项目上下文信息。它提供了一套完整的工具来创建、更新和查询项目记忆库。

## MCP 协议简介

MCP (Model Context Protocol) 是一个开放标准，用于AI助手与外部工具和数据源之间的安全连接。Memory Bank MCP 利用这个协议来提供结构化的项目上下文管理。

## Memory Bank MCP 核心功能

### 1. 记忆库结构管理
- 获取记忆库文件结构
- 生成记忆库模板
- 分析项目摘要

### 2. 项目上下文维护
- 自动分析项目状态
- 生成结构化文档
- 维护项目连续性

## 安装和配置

### 前置要求
- Cursor IDE
- Node.js 环境
- MCP 客户端支持

### 安装步骤

1. **安装 Memory Bank MCP 包**
```bash
npm install -g @memory-bank/mcp
```

2. **配置 Cursor IDE**
在 Cursor 设置中添加 MCP 服务器配置：

```json
{
  "mcp": {
    "servers": {
      "memory-bank": {
        "command": "memory-bank-mcp",
        "args": ["--project", "/path/to/your/project"]
      }
    }
  }
}
```

3. **初始化项目记忆库**
```bash
memory-bank init --project ./your-project
```

## 基本使用

### 1. 获取记忆库结构

使用 `get_memory_bank_structure` 工具来了解记忆库的文件结构：

```javascript
// 在 Cursor 中调用
const structure = await mcp_memory_bank_get_memory_bank_structure();
console.log(structure);
```

### 2. 生成记忆库模板

为特定文件生成模板：

```javascript
// 生成项目简介模板
const template = await mcp_memory_bank_generate_memory_bank_template("projectbrief.md");
```

### 3. 分析项目摘要

自动分析项目并生成建议：

```javascript
const analysis = await mcp_memory_bank_analyze_project_summary("Flappy Bird游戏项目，包含HTML5 Canvas实现");
```

## 记忆库文件类型

### 1. projectbrief.md - 项目简介
记录项目的基本信息、目标和范围。

**模板内容：**
```markdown
# 项目简介

## 项目名称
[项目名称]

## 项目目标
[项目的主要目标和愿景]

## 核心功能
- [功能1]
- [功能2]
- [功能3]

## 技术栈
- [技术1]
- [技术2]
- [技术3]

## 项目状态
[当前开发状态]
```

### 2. techContext.md - 技术上下文
详细描述技术实现、架构和开发环境。

**模板内容：**
```markdown
# 技术上下文

## 技术栈
- 前端：[技术栈]
- 后端：[技术栈]
- 数据库：[数据库类型]
- 部署：[部署方式]

## 架构设计
[系统架构描述]

## 开发环境
- Node.js 版本：[版本]
- 包管理器：[npm/yarn/pnpm]
- 开发工具：[工具列表]

## 代码规范
[代码风格和规范]
```

### 3. productContext.md - 产品上下文
描述产品功能、用户体验和业务需求。

**模板内容：**
```markdown
# 产品上下文

## 产品概述
[产品描述]

## 目标用户
[用户群体描述]

## 核心功能
[主要功能列表]

## 用户体验
[UX设计原则]

## 业务需求
[商业目标和要求]
```

### 4. systemPatterns.md - 系统模式
记录代码模式、设计原则和最佳实践。

**模板内容：**
```markdown
# 系统模式

## 设计模式
[使用的设计模式]

## 代码组织
[代码结构说明]

## 最佳实践
[开发最佳实践]

## 约定
[团队约定和规范]
```

### 5. activeContext.md - 活跃上下文
跟踪当前开发状态和近期变更。

**模板内容：**
```markdown
# 活跃上下文

## 当前状态
[当前开发状态]

## 近期变更
[最近的代码变更]

## 待办事项
[需要完成的任务]

## 关注点
[当前关注的问题]
```

### 6. progress.md - 进度记录
记录开发里程碑和版本更新。

**模板内容：**
```markdown
# 进度记录

## 版本历史
[版本更新记录]

## 里程碑
[重要里程碑]

## 决策记录
[重要技术决策]

## 学习记录
[项目中学到的经验]
```

## 高级功能

### 1. 自动分析项目
Memory Bank MCP 可以自动分析项目结构并生成建议：

```javascript
// 分析项目摘要
const suggestions = await mcp_memory_bank_analyze_project_summary(`
Flappy Bird游戏项目：
- 使用HTML5 Canvas实现
- 模块化JavaScript架构
- 包含物理引擎和碰撞检测
- 支持难度选择和排行榜
`);
```

### 2. 智能模板生成
根据项目类型自动生成合适的模板：

```javascript
// 为游戏项目生成模板
const gameTemplate = await mcp_memory_bank_generate_memory_bank_template("projectbrief.md");
```

### 3. 上下文维护
自动维护项目上下文的连续性和一致性。

## 最佳实践

### 1. 定期更新
- 每次重要变更后更新记忆库
- 保持信息的时效性
- 记录重要的架构决策

### 2. 结构化信息
- 使用清晰的标题和段落
- 保持信息的逻辑组织
- 包含必要的代码示例

### 3. 协作友好
- 编写清晰的文档
- 使用标准化的格式
- 包含必要的上下文信息

### 4. 版本控制
- 将记忆库文件纳入版本控制
- 跟踪记忆库的变更历史
- 与代码变更同步更新

## 实际应用示例

### 示例：Flappy Bird项目

```javascript
// 1. 获取记忆库结构
const structure = await mcp_memory_bank_get_memory_bank_structure();

// 2. 生成项目简介模板
const projectBrief = await mcp_memory_bank_generate_memory_bank_template("projectbrief.md");

// 3. 分析项目摘要
const analysis = await mcp_memory_bank_analyze_project_summary(`
Flappy Bird游戏项目：
- HTML5 Canvas游戏引擎
- 模块化JavaScript架构
- 物理引擎和碰撞检测
- 难度系统和排行榜
- 响应式用户界面
`);
```

## 故障排除

### 常见问题

1. **MCP连接失败**
   - 检查Cursor IDE配置
   - 确认MCP服务器运行状态
   - 验证项目路径设置

2. **记忆库文件缺失**
   - 运行初始化命令
   - 检查文件权限
   - 验证项目结构

3. **模板生成失败**
   - 检查文件名格式
   - 确认支持的模板类型
   - 查看错误日志

### 调试技巧

1. **启用详细日志**
```bash
memory-bank --verbose --debug
```

2. **检查MCP连接**
```bash
mcp-status --server memory-bank
```

3. **验证记忆库结构**
```bash
memory-bank validate --project ./your-project
```

## 总结

Memory Bank MCP 是一个强大的工具，它通过MCP协议提供了结构化的项目上下文管理功能。通过合理使用Memory Bank MCP，你可以：

- 提高与AI助手的协作效率
- 保持项目上下文的连续性
- 减少重复性对话
- 支持长期项目维护

## 相关资源

- [MCP协议官方文档](https://modelcontextprotocol.io/)
- [Memory Bank GitHub仓库](https://github.com/memory-bank/mcp)
- [Cursor IDE MCP支持](https://cursor.sh/docs/mcp)
- [项目示例代码](https://github.com/your-repo/flappy-bird-memory-bank)

---

*本教程基于Memory Bank MCP最新版本编写，适用于Cursor IDE环境。*
