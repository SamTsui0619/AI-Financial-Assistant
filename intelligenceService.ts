
import { MarketIntelligence, ModelConfig, NewsItem, StrategyData, GlobalReportData } from './types';
import { MODEL_CONFIGS } from './constants';

const blacklistedModelIds = new Set<string>();

const INTELLIGENCE_SCHEMA_PROMPT = `
你必须返回一个严格的 JSON 对象，包含以下字段：
{
  "indices": [{"name": "指数", "value": "数值", "change": "跌涨", "isUp": true}],
  "globalIndices": [{"name": "全球指数", "value": "数值", "change": "跌涨", "isUp": true}],
  "commodities": [{"name": "大宗商品", "value": "数值", "change": "跌涨", "isUp": true}],
  "news": [{"id": "uuid", "tag": "标签", "tagType": "bullish/bearish/neutral", "title": "标题", "source": "来源媒体名称", "sourceUrl": "真实有效URL（严禁捏造）", "content": "内容", "displayTime": "时间"}],
  "sentimentScore": 0-100,
  "sentimentAnalysis": "行情研判"
}
`;

function generateReliableSourceUrl(title: string, sourceName: string): string {
  const query = encodeURIComponent(`${sourceName} ${title}`);
  if (sourceName.match(/新浪|东方财富|雪球|财联社|华尔街见闻/)) {
    return `https://www.baidu.com/s?wd=${query}`;
  }
  return `https://www.bing.com/news/search?q=${query}`;
}

function validateUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    const suspiciousPatterns = [/example\.com/, /test\.com/, /news\.com\/.*id=\d+$/];
    return !suspiciousPatterns.some(pattern => pattern.test(parsed.hostname + parsed.pathname));
  } catch (e) {
    return false;
  }
}

function extractAndParseJSON(str: string): any {
  if (!str) throw new Error("AI 返回了空响应");
  let cleaned = str.trim();
  const firstBrace = cleaned.indexOf('{');
  const firstBracket = cleaned.indexOf('[');
  let start = -1;
  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) start = firstBrace;
  else if (firstBracket !== -1) start = firstBracket;

  const lastBrace = cleaned.lastIndexOf('}');
  const lastBracket = cleaned.lastIndexOf(']');
  let end = -1;
  if (lastBrace !== -1 && (lastBracket === -1 || lastBrace > lastBracket)) end = lastBrace;
  else if (lastBracket !== -1) end = lastBracket;

  if (start !== -1 && end !== -1 && end > start) {
    cleaned = cleaned.substring(start, end + 1);
  }

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    const lastResort = cleaned.replace(/\\n/g, '').replace(/\\"/g, '"');
    try {
      return JSON.parse(lastResort);
    } catch (e2) {
      throw new Error("AI 响应解析失败");
    }
  }
}

async function callModelAPI(model: ModelConfig, systemPrompt: string, userPrompt: string): Promise<any> {
  let modelId = model.id;
  if (model.id === 'deepseek') modelId = 'deepseek-chat';
  if (model.id === 'kimi') modelId = 'moonshot-v1-8k';
  if (model.id === 'doubao') modelId = 'Doubao-pro-4k';
  if (model.id === 'ali') modelId = 'qwen-turbo';

  try {
    const response = await fetch(model.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${model.apiKey}`
      },
      body: JSON.stringify({
        model: modelId,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.5,
        max_tokens: 3000
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      if (response.status === 402 || response.status === 401) {
        blacklistedModelIds.add(model.id);
      }
      throw new Error(`[${model.name}] ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || data.result || "";
    return extractAndParseJSON(content);
  } catch (err: any) {
    console.error(`Call Error [${model.name}]:`, err.message);
    throw err;
  }
}

export async function deepIntelligenceScan(targetDate?: string): Promise<NewsItem[]> {
  const activeModels = MODEL_CONFIGS.filter(m => m.connected && !blacklistedModelIds.has(m.id));
  if (activeModels.length === 0) {
    if (MODEL_CONFIGS.some(m => m.connected)) {
      blacklistedModelIds.clear();
      return deepIntelligenceScan(targetDate);
    }
    throw new Error("当前无可用 AI 引擎。");
  }

  const dateStr = targetDate || new Date().toLocaleString();
  const system = `你是一个顶级宏观情报专家。执行【深度全量扫描】。挖掘 ${dateStr} 极具价值的【非共识情报】。
  必须返回严格的 JSON 数组，包含 5-6 条深度情报。
  [{"id": "uuid", "tag": "标签", "tagType": "critical_bullish/critical_bearish", "title": "标题", "source": "信源名称", "sourceUrl": "", "content": "详尽逻辑", "displayTime": "时间"}]`;
  
  const user = `立刻穿透扫描盘面。挖掘 5 条以上深层见解。`;

  const promises = activeModels.map(async (model) => {
    try {
      const result = await callModelAPI(model, system, user);
      const items = Array.isArray(result) ? result : (result.news || []);
      return items.map((item: any) => {
        const isValid = validateUrl(item.sourceUrl);
        return {
          ...item,
          id: item.id || `${model.id}-${Math.random().toString(36).substr(2, 9)}`,
          displayTime: item.displayTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          aiProvider: model.name,
          isHistorical: !!targetDate,
          sourceUrl: isValid ? item.sourceUrl : generateReliableSourceUrl(item.title, item.source)
        };
      });
    } catch (e) { return []; }
  });

  const allResults = await Promise.all(promises);
  const flattened = allResults.flat();
  if (flattened.length === 0) throw new Error("全集群挖掘任务失败。");
  return flattened;
}

async function callWithFailover(systemPrompt: string, userPrompt: string): Promise<{result: any, provider: string}> {
  const availableModels = MODEL_CONFIGS.filter(m => m.connected && !blacklistedModelIds.has(m.id));
  for (const model of availableModels) {
    try {
      const result = await callModelAPI(model, systemPrompt, userPrompt);
      return { result, provider: model.name };
    } catch (e: any) { continue; }
  }
  throw new Error("AI 核心链路完全中断。");
}

export async function fetchLiveIntelligenceResilient(): Promise<{data: MarketIntelligence | null, error: string | null}> {
  try {
    const system = `你是一个顶级实时金融分析师。请直接返回 JSON 数据。严禁捏造 sourceUrl。${INTELLIGENCE_SCHEMA_PROMPT}`;
    const user = `获取 ${new Date().toLocaleString()} 全球核心资产行情。`;
    const { result, provider } = await callWithFailover(system, user);
    if (result.news) {
      result.news = result.news.map((n: any) => ({
        ...n,
        sourceUrl: validateUrl(n.sourceUrl) ? n.sourceUrl : generateReliableSourceUrl(n.title, n.source)
      }));
    }
    return { data: { ...result, providerName: provider, lastUpdated: new Date().toLocaleTimeString() }, error: null };
  } catch (e: any) {
    return { data: null, error: e.message };
  }
}

export async function testModelConnection(model: ModelConfig): Promise<boolean> {
  try {
    const modelId = model.id === 'deepseek' ? 'deepseek-chat' : (model.id === 'kimi' ? 'moonshot-v1-8k' : model.id);
    const response = await fetch(model.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${model.apiKey}`
      },
      body: JSON.stringify({ model: modelId, messages: [{ role: 'user', content: 'hi' }], max_tokens: 5 })
    });
    if (response.ok) blacklistedModelIds.delete(model.id);
    return response.ok;
  } catch (e) { return false; }
}

export async function generateTradingStrategy(news: NewsItem): Promise<StrategyData> {
  const STRATEGY_PROMPT = `{"action": "买入/卖出/持有/观望", "confidence": 0-100, "riskLevel": "低/中/高", "targets": ["标的"], "entryPrice": "区间", "takeProfit": "目标", "stopLoss": "触发", "reasoning": ["逻辑链1", "逻辑链2"], "timeframe": "建议持仓时长"}`;
  try {
    const system = `你是一个资产管理经理。请根据情报按 JSON 格式输出策略建议。`;
    const user = `情报：${news.title}\n内容：${news.content}\n${STRATEGY_PROMPT}`;
    const { result } = await callWithFailover(system, user);
    return result;
  } catch (e: any) { throw new Error(e.message); }
}

/**
 * 综合分析深度全量情报，生成全局宏观分析报告
 */
export async function generateTimelineReport(newsList: NewsItem[]): Promise<GlobalReportData> {
  const dataSummary = newsList.map(n => `[${n.tag}] ${n.title}: ${n.content || ''}`).join('\n');
  const REPORT_PROMPT = `
  你是一个顶级对冲基金策略主管。基于以下深度挖掘的情报集合，生成一份【全局宏观分析决策报告】。
  必须返回 JSON 格式：
  {
    "outlook": "看多/看空/震荡/谨慎",
    "sentimentScore": 0-100,
    "macroThemes": ["核心主题1", "核心主题2"],
    "riskAssessment": "风险详述",
    "assetAllocation": [{"asset": "资产名", "action": "增持/减持/对冲", "reason": "理由"}],
    "keyNarratives": [{"title": "主线逻辑", "detail": "详细拆解"}],
    "executiveSummary": "执行摘要"
  }
  `;
  
  try {
    const system = `你是一个宏观策略专家。必须基于提供的情报事实进行逻辑推演。`;
    const user = `以下是深度挖掘的 ${newsList.length} 条情报：\n${dataSummary}\n\n${REPORT_PROMPT}`;
    const { result } = await callWithFailover(system, user);
    return result;
  } catch (e: any) {
    throw new Error(`报告生成失败: ${e.message}`);
  }
}
