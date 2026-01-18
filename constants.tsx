
import { ModelConfig } from './types';

export const MODEL_CONFIGS: ModelConfig[] = [
  {
    id: 'deepseek',
    name: 'DeepSeek-V3',
    provider: 'DeepSeek',
    description: '深度求索 · 开源最强中文模型',
    logo: 'https://picsum.photos/seed/deepseek/100/100',
    connected: true,
    apiKey: 'sk-4d8c8a00c1834bb4a44c69cd3aa15efb', // 用户提供的最新备用密钥
    endpoint: 'https://api.deepseek.com/chat/completions'
  },
  {
    id: 'kimi',
    name: 'Kimi (Moonshot)',
    provider: '月之暗面',
    description: '超长上下文 · 深度搜索分析',
    logo: 'https://picsum.photos/seed/kimi/100/100',
    connected: true,
    apiKey: 'sk-S0Shf5doyEdQ0AlGEOxVAAGQNBBrmWFrsBa9oYyKaPWwi0Qo',
    endpoint: 'https://api.moonshot.cn/v1/chat/completions'
  },
  {
    id: 'doubao',
    name: '豆包 (Doubao)',
    provider: '字节跳动',
    description: '海量知识 · 实时联网插件',
    logo: 'https://picsum.photos/seed/doubao/100/100',
    connected: true,
    apiKey: '51c60ad9-3faf-43f5-9c67-d51978c920b9',
    endpoint: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions'
  },
  {
    id: 'baidu',
    name: '文心一言 (ERNIE)',
    provider: '百度',
    description: '知识增强 · 产业落地首选',
    logo: 'https://picsum.photos/seed/baidu/100/100',
    connected: true,
    apiKey: 'bce-v3/ALTAK-xw53uPG7rDwdCwBOOgTJ5/5c56b3dba98e7bccfbcbc18988347fe1cadd449b',
    endpoint: 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/completions'
  },
  {
    id: 'ali',
    name: '通义千问 (Qianwen)',
    provider: '阿里巴巴',
    description: '通义万相 · 商业分析专家',
    logo: 'https://picsum.photos/seed/ali/100/100',
    connected: true,
    apiKey: 'sk-4683d005ed8145cbba5dc0ef7c99dcc8',
    endpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions'
  }
];
