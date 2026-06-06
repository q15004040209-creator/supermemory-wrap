# Supermemory Wrapper

[English](#english) | [中文](#中文)

---

## English

### Overview

**Supermemory** is an AI-native memory and context engine that gives your AI agents persistent, personalized memory across every conversation. It automatically learns from conversations, extracts facts, builds user profiles, handles knowledge updates, and delivers the right context at the right time.

> ⭐ **25,767 GitHub stars** · Week +2,944 · **#1 on LongMemEval, LoCoMo, and ConvoMem benchmarks**

### Key Features

| Feature | Description |
|---|---|
| **Memory** | Extracts and stores facts from conversations. Handles temporal changes, contradictions, and automatic forgetting. |
| **User Profiles** | Auto-maintained user context — stable facts + recent activity. One call, ~50ms. |
| **Hybrid Search** | RAG + Memory in a single query. Combines knowledge base retrieval with personalized context. |
| **Connectors** | Google Drive · Gmail · Notion · OneDrive · GitHub — auto-sync with real-time webhooks. |
| **Multi-modal** | PDFs, images (OCR), videos (transcription), code (AST-aware chunking). |

### Quick Start

```bash
npm install supermemory   # or: pip install supermemory
```

```typescript
import Supermemory from "supermemory";

const client = new Supermemory();

// Store a conversation
await client.add({
  content: "User loves TypeScript and prefers functional patterns",
  containerTag: "user_123",
});

// Get user profile + relevant memories in one call
const { profile, searchResults } = await client.profile({
  containerTag: "user_123",
  q: "What programming style does the user prefer?",
});

// profile.static  → ["Loves TypeScript", "Prefers functional patterns"]
// profile.dynamic → ["Working on API integration"]
// searchResults   → Relevant memories ranked by similarity
```

### Framework Integrations

```typescript
// Vercel AI SDK
import { withSupermemory } from "@supermemory/tools/ai-sdk";
const model = withSupermemory(openai("gpt-4o"), { containerTag: "user_123" });

// Mastra
import { withSupermemory } from "@supermemory/tools/mastra";
const agent = new Agent(withSupermemory(config, "user-123", { mode: "full" }));
```

Supports: **Vercel AI SDK** · **LangChain** · **LangGraph** · **OpenAI Agents SDK** · **Mastra** · **Agno** · **Claude Memory Tool** · **n8n**

### MCP Server (Quick Install)

```bash
npx -y install-mcp@latest https://mcp.supermemory.ai/mcp --client claude --oauth=yes
```

### Project Structure

```
supermemory-wrap/
├── README.md
├── package.json
├── tsconfig.json
├── .gitignore
└── demo.ts          # TypeScript demo
```

### API Reference

| Method | Purpose |
|---|---|
| `client.add()` | Store content — text, conversations, URLs, HTML |
| `client.profile()` | User profile + optional search in one call |
| `client.search.memories()` | Hybrid search across memories and documents |
| `client.search.documents()` | Document search with metadata filters |
| `client.documents.uploadFile()` | Upload PDFs, images, videos, code |
| `client.documents.list()` | List and filter documents |
| `client.settings.update()` | Configure memory extraction and chunking |

Full docs: [supermemory.ai/docs](https://supermemory.ai/docs)

### Benchmark Results

| Benchmark | Score | Rank |
|---|---|---|
| **LongMemEval** | 81.6% | **#1** |
| **LoCoMo** | — | **#1** |
| **ConvoMem** | — | **#1** |

---

## 中文

### 概述

**Supermemory** 是面向 AI 的记忆与上下文引擎，为 AI Agent 提供跨对话的持久化、个性化记忆。它自动从对话中学习、提取事实、构建用户画像、处理知识更新，并在正确的时间提供正确的上下文。

> ⭐ **GitHub 25,767 星** · 本周 +2,944 · **LongMemEval、LoCoMo、ConvoMem 三大基准测试 #1**

### 核心功能

| 功能 | 说明 |
|---|---|
| **记忆 (Memory)** | 从对话中提取并存储事实，处理时序变化、矛盾冲突，自动遗忘过期信息。 |
| **用户画像 (User Profiles)** | 自动维护用户上下文 — 静态事实 + 近期动态。一次调用，约 50ms。 |
| **混合搜索 (Hybrid Search)** | RAG + Memory 一体化查询，融合知识库检索与个性化上下文。 |
| **连接器 (Connectors)** | Google Drive · Gmail · Notion · OneDrive · GitHub — 实时同步网页挂钩。 |
| **多模态提取** | PDF、图片（OCR）、视频（转录）、代码（AST 分块）。上传即用。 |

### 快速开始

```bash
npm install supermemory   # 或：pip install supermemory
```

```typescript
import Supermemory from "supermemory";

const client = new Supermemory();

// 存储对话内容
await client.add({
  content: "用户喜欢 TypeScript，偏爱函数式编程风格",
  containerTag: "user_123",
});

// 一次调用获取用户画像 + 相关记忆
const { profile, searchResults } = await client.profile({
  containerTag: "user_123",
  q: "用户的编程风格偏好是什么？",
});

// profile.static  → ["喜欢 TypeScript", "偏爱函数式风格"]
// profile.dynamic → ["正在做 API 集成"]
// searchResults   → 按相似度排序的相关记忆
```

### 框架集成

```typescript
// Vercel AI SDK
import { withSupermemory } from "@supermemory/tools/ai-sdk";
const model = withSupermemory(openai("gpt-4o"), { containerTag: "user_123" });

// Mastra
import { withSupermemory } from "@supermemory/tools/mastra";
const agent = new Agent(withSupermemory(config, "user-123", { mode: "full" }));
```

支持：**Vercel AI SDK** · **LangChain** · **LangGraph** · **OpenAI Agents SDK** · **Mastra** · **Agno** · **Claude Memory Tool** · **n8n**

### MCP 服务器（快速安装）

```bash
npx -y install-mcp@latest https://mcp.supermemory.ai/mcp --client claude --oauth=yes
```

### 项目结构

```
supermemory-wrap/
├── README.md
├── package.json
├── tsconfig.json
├── .gitignore
└── demo.ts          # TypeScript 示例
```

### API 一览

| 方法 | 用途 |
|---|---|
| `client.add()` | 存储内容 — 文本、对话、URL、HTML |
| `client.profile()` | 用户画像 + 可选搜索，一次调用完成 |
| `client.search.memories()` | 跨记忆与文档的混合搜索 |
| `client.search.documents()` | 带元数据过滤的文档搜索 |
| `client.documents.uploadFile()` | 上传 PDF、图片、视频、代码 |
| `client.documents.list()` | 列出和过滤文档 |
| `client.settings.update()` | 配置记忆提取与分块策略 |

完整文档：[supermemory.ai/docs](https://supermemory.ai/docs)

### 基准测试成绩

| 基准测试 | 分数 | 排名 |
|---|---|---|
| **LongMemEval** | 81.6% | **#1** |
| **LoCoMo** | — | **#1** |
| **ConvoMem** | — | **#1** |

---

## Links

- 📖 [Documentation](https://supermemory.ai/docs)
- 🚀 [Quickstart](https://supermemory.ai/docs/quickstart)
- 📊 [MemoryBench](https://supermemory.ai/docs/memorybench/overview)
- 💬 [Discord](https://supermemory.link/discord)
- 🐦 [Twitter](https://twitter.com/supermemory)

---

*Give your AI a memory. It's about time.*