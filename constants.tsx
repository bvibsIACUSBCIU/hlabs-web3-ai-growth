/** 存储中英文语言内容、配置参数及全局静态数据的常量文件 */
import { Bot, Network, Code2 } from 'lucide-react';
import { ModuleData } from './types';

const zh = {
  hero: {
    status: '系统运行中',
    subtitle: "AI 驱动的 Web3 增长治理基础设施",
    microCopy: "赋能全球项目方与创作者生态",
    englishSubtitle: "AI-Powered Web3 Growth Governance Infrastructure",
    cta: "立即启动",
    ctaSub: "Launch App",
    ctaNote: "开启 Web3 自动化增长",
    logs: [
      '正在连接主网...',
      '加载 AI 模型 [GEMINI_2.5_PRO]...',
      '同步节点数据 (14,203)...',
      '优化路由表...',
      '系统就绪.'
    ],
    metrics: {
      load: '网络负载',
      tps: 'TPS',
      nodes: '活跃节点'
    }
  },
  modules: {
    title: 'AI (Agent) 增长中枢',
    subtitle: '自动化 · 分布式 · 基础设施',
    list: [
      {
        id: 'hbot',
        title: 'HBOT 智能体',
        subtitle: 'AI 首席运营官',
        valueProp: '以 <span class="text-hermes-orange font-bold">1/10</span> 成本实现 <span class="text-electric-blue font-bold">10x</span> 运营效率。',
        highlights: ['24/7 智能叙事', '全平台流量共振', 'AI 日报系统'],
        ctaText: '体验 HBOT',
        icon: Bot
      },
      {
        id: 'kol',
        title: 'KOL 矩阵',
        subtitle: '分布式分发中枢',
        valueProp: '构建 <span class="text-hermes-orange font-bold">可量化</span> 的全球增长节点网络。',
        highlights: ['H-Score 精准匹配', 'Bounty 悬赏分发', '真实转化追踪'],
        ctaText: '接入网络',
        icon: Network
      },
      {
        id: 'htech',
        title: 'H-Tech 工厂',
        subtitle: '源代码技术基建',
        valueProp: '拒绝黑盒，拥抱 <span class="text-hermes-orange font-bold">透明化</span> 技术交付。',
        highlights: ['全场景定制开发', '私有化 AI 训练', 'Web3 基础设施'],
        ctaText: '技术方案',
        icon: Code2
      }
    ]
  },
  comparison: {
    title: '去中心化神经网络驱动',
    pain: {
      title: '传统模式',
      desc: '运营割裂，人力成本高昂，数据孤岛导致错失市场良机。',
      label: '系统过载'
    },
    solution: {
      title: 'HLabs 方案',
      desc: '统一 AI 编排，自动化弹性扩展，基于数据的精准决策。',
      label: 'AI 治理'
    }
  },
  partners: {
    strategic: '战略合作伙伴',
    media: '合作媒体'
  },
  nav: {
    items: ['HBOT', 'KOL 矩阵', 'H-Tech'],
    connect: '连接钱包',
    launch: '启动'
  },
  footer: {
    rights: 'Web3 AI 增长引擎',
    links: ['推特', '电报', '文档']
  }
};

const en = {
  hero: {
    status: 'SYSTEM OPERATIONAL',
    subtitle: "AI-Powered Web3 Growth Governance Infrastructure",
    microCopy: "Empowering Global Projects & Creator Ecosystems",
    englishSubtitle: "INTELLIGENCE • DISTRIBUTION • INFRASTRUCTURE",
    cta: "INITIALIZE",
    ctaSub: "Launch App",
    ctaNote: "Start Automated Growth",
    logs: [
      'CONNECTING_TO_MAINNET...',
      'LOADING_AI_MODELS [GEMINI_2.5_PRO]...',
      'SYNCING_NODES (14,203)...',
      'OPTIMIZING_ROUTING_TABLE...',
      'SYSTEM_READY.'
    ],
    metrics: {
      load: 'Network Load',
      tps: 'TPS',
      nodes: 'Active Nodes'
    }
  },
  modules: {
    title: 'AI (Agent) Growth Hub',
    subtitle: 'AUTOMATION • DISTRIBUTION • INFRASTRUCTURE',
    list: [
      {
        id: 'hbot',
        title: 'HBOT Intelligence',
        subtitle: 'The AI COO',
        valueProp: 'Achieve <span class="text-electric-blue font-bold">10x</span> efficiency at <span class="text-hermes-orange font-bold">1/10</span> the cost.',
        highlights: ['24/7 Narrative Control', 'Omni-channel Sync', 'AI Daily Reports'],
        ctaText: 'Explore HBOT',
        icon: Bot
      },
      {
        id: 'kol',
        title: 'KOL Matrix',
        subtitle: 'Decentralized Hub',
        valueProp: 'Building a <span class="text-hermes-orange font-bold">Quantifiable</span> global growth node network.',
        highlights: ['H-Score Matching', 'Bounty Distribution', 'Real Conversion Tracking'],
        ctaText: 'Access Network',
        icon: Network
      },
      {
        id: 'htech',
        title: 'H-Tech Factory',
        subtitle: 'Source Code Infra',
        valueProp: 'Reject black boxes. Embrace <span class="text-hermes-orange font-bold">Transparent</span> technical delivery.',
        highlights: ['Custom Development', 'Private AI Training', 'Web3 Infrastructure'],
        ctaText: 'View Stack',
        icon: Code2
      }
    ]
  },
  comparison: {
    title: 'Powered by Decentralized Neural Networks',
    pain: {
      title: 'Traditional Mode',
      desc: 'Fragmented operations, high human cost, and data silos leading to missed opportunities.',
      label: 'SYSTEM OVERLOAD'
    },
    solution: {
      title: 'HLabs Solution',
      desc: 'Unified AI orchestration, automated scaling, and precise data-driven decision making.',
      label: 'AI GOVERNANCE'
    }
  },
  partners: {
    strategic: 'Strategic Partners',
    media: 'Strategic Media'
  },
  nav: {
    items: ['HBOT', 'KOL Matrix', 'H-Tech'],
    connect: 'Connect Wallet',
    launch: 'Launch'
  },
  footer: {
    rights: 'AI-Powered Growth for Web3',
    links: ['Twitter', 'Telegram', 'Docs']
  }
};

export const CONTENT = { zh, en };