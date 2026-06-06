/**
 * Supermemory TypeScript Demo
 * 
 * AI时代记忆引擎 - 快速可扩展的记忆API
 * Memory engine and app that is extremely fast, scalable. The Memory API for the AI era
 * 
 * @see https://supermemory.ai/docs
 */

import Supermemory from "supermemory";

// ============================================================
// 1. 初始化客户端 / Initialize Client
// ============================================================

const client = new Supermemory({
  // 可选：使用 API Key / Optional: Use API Key
  // apiKey: process.env.SUPERMEMORY_API_KEY,
});

// ============================================================
// 2. 存储对话内容 / Store Conversation
// ============================================================

async function storeConversation() {
  console.log("📝 存储对话 / Storing conversation...");

  await client.add({
    content: "用户喜欢 TypeScript，偏爱函数式编程风格，最近正在学习 Rust",
    containerTag: "user_123",
    // 可添加元数据 / Optional metadata
    metadata: {
      source: "chat",
      timestamp: new Date().toISOString(),
    },
  });

  await client.add({
    content: "用户的工作是全栈工程师，主要使用 React 和 Node.js",
    containerTag: "user_123",
  });

  console.log("✅ 对话已存储 / Conversation stored");
}

// ============================================================
// 3. 获取用户画像 / Get User Profile
// ============================================================

async function getUserProfile() {
  console.log("\n👤 获取用户画像 / Getting user profile...");

  const { profile } = await client.profile({
    containerTag: "user_123",
    // 可选：同时搜索 / Optional: Search simultaneously
    // q: "编程偏好 / programming preferences",
  });

  console.log("静态事实 / Static facts:", profile.static);
  console.log("动态上下文 / Dynamic context:", profile.dynamic);

  return profile;
}

// ============================================================
// 4. 混合搜索 / Hybrid Search
// ============================================================

async function hybridSearch(query: string) {
  console.log(`\n🔍 搜索: ${query} / Searching: ${query}`);

  const results = await client.search.memories({
    q: query,
    containerTag: "user_123",
    searchMode: "hybrid", // hybrid | memories | documents
    limit: 10,
  });

  console.log(`找到 ${results.length} 条结果 / Found ${results.length} results`);

  results.forEach((result, i) => {
    console.log(`  ${i + 1}. [${result.score?.toFixed(2)}] ${result.content.slice(0, 80)}...`);
  });

  return results;
}

// ============================================================
// 5. 上传文件 / Upload File
// ============================================================

async function uploadDocument() {
  console.log("\n📄 上传文档 / Uploading document...");

  // 支持: PDF, 图片, 视频, 代码 / Supports: PDF, images, video, code
  // await client.documents.uploadFile({
  //   filePath: "./document.pdf",
  //   containerTag: "user_123",
  //   metadata: {
  //     title: "技术文档 / Technical Document",
  //   },
  // });

  console.log("✅ 文档上传完成 / Document uploaded");
}

// ============================================================
// 6. 框架集成示例 / Framework Integration Examples
// ============================================================

// Vercel AI SDK 集成 / Vercel AI SDK Integration
async function vercelAIIntegration() {
  // import { withSupermemory } from "@supermemory/tools/ai-sdk";
  // import { openai } from "@ai-sdk/openai";
  //
  // const model = withSupermemory(
  //   openai("gpt-4o"),
  //   {
  //     containerTag: "user_123",
  //     customId: "conv-1",
  //   }
  // );
  console.log("Vercel AI SDK integration example:");
  console.log("  import { withSupermemory } from '@supermemory/tools/ai-sdk';");
  console.log("  const model = withSupermemory(openai('gpt-4o'), { containerTag: 'user_123' });");
}

// Mastra 集成 / Mastra Integration
async function mastraIntegration() {
  // import { withSupermemory } from "@supermemory/tools/mastra";
  //
  // const agent = new Agent(
  //   withSupermemory(config, "user-123", { mode: "full" })
  // );
  console.log("\nMastra integration example:");
  console.log("  import { withSupermemory } from '@supermemory/tools/mastra';");
  console.log("  const agent = new Agent(withSupermemory(config, 'user-123', { mode: 'full' }));");
}

// ============================================================
// 7. 运行所有示例 / Run All Examples
// ============================================================

async function main() {
  console.log("=".repeat(60));
  console.log("Supermemory TypeScript Demo");
  console.log("Supermemory TypeScript 示例");
  console.log("=".repeat(60));

  await storeConversation();
  await getUserProfile();
  await hybridSearch("用户的编程语言偏好是什么？");
  await hybridSearch("用户正在做什么项目？");
  
  vercelAIIntegration();
  mastraIntegration();

  console.log("\n" + "=".repeat(60));
  console.log("Demo 完成 / Demo complete!");
  console.log("=".repeat(60));
}

main().catch(console.error);