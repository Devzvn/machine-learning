export interface SectionMeta {
  title: string;
  num: string;
  subtitle: string;
  accent: string;
  accentMuted: string;
  tagClass: string;
}

/** 专栏的站名和分组写在这里，文章放在 src/content/notes。 */
export const site = {
  name: '机器学习',
  description:
    '一份中文机器学习笔记：以 Python 3.13 与 scikit-learn 1.10 为基线，先写清机器学习是什么、术语和版本，再完成第一次训练，并把样本、特征和训练集、验证集、测试集分开。',
  author: 'Devzvn',
  authorRole: '把模型和评估写成能对照代码复现的页面',
  authorUrl: 'https://github.com/Devzvn',
  githubUrl: 'https://github.com/Devzvn/machine-learning',
  /** 形如 owner/name。填写后，首页显示 Star，笔记页出现「在 GitHub 编辑」。 */
  githubRepo: 'Devzvn/machine-learning',
  githubLabel: '仓库',
  eyebrow: '博客专栏',
  lead: '先把问题、术语、版本和一次最小训练立住，再把表格数据切成职责不同的几份。',
  summary:
    '已上线 5 篇：机器学习是什么、术语地图、版本坐标、第一次训练，以及数据集与划分。',
  status: '持续整理 · scikit-learn 1.10 基线',
  formats: '可运行示例、真实训练输出、指标对照与泄漏排查',
  routeTitle: '建议的阅读顺序',
  routeHint:
    '先读导引拿到问题、术语、版本和第一次训练，再读数据集与划分，把训练集、验证集和测试集的职责分开。',
  routeFootLabel: '',
  routeFootLink: '',
  directoryTitle: '专栏目录',
  directoryHint: '按分组排列，组内顺序即建议的阅读顺序。',
  year: 2026,
  styleSourceName: 'Deep Agents 实战',
  styleSourceUrl: 'https://github.com/datawhalechina/deepagents-in-action',
};

export const sections: SectionMeta[] = [
  {
    title: '导引',
    num: 'I',
    subtitle: '机器学习解决什么问题，以及今天该用哪一套 Python 工具',
    accent: '#1a1a2e',
    accentMuted: 'rgba(26,26,46,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '数据与特征工程',
    num: 'II',
    subtitle: '划分、清洗、缩放、编码、选择与构造',
    accent: '#b8860b',
    accentMuted: 'rgba(184,134,11,0.06)',
    tagClass: 'bg-gold text-white',
  },
  {
    title: '模型评估与求解',
    num: 'III',
    subtitle: '损失、过拟合、正则化、交叉验证、优化与指标',
    accent: '#2b6cb0',
    accentMuted: 'rgba(43,108,176,0.06)',
    tagClass: 'bg-accent text-white',
  },
  {
    title: '近邻与线性模型',
    num: 'IV',
    subtitle: 'KNN、线性回归、逻辑回归与感知机',
    accent: '#2f6f4e',
    accentMuted: 'rgba(47,111,78,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '概率、树与间隔',
    num: 'V',
    subtitle: '朴素贝叶斯、决策树与支持向量机',
    accent: '#8a4b2f',
    accentMuted: 'rgba(138,75,47,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '集成学习',
    num: 'VI',
    subtitle: 'Bagging、随机森林、AdaBoost 与梯度提升树',
    accent: '#6b4f8a',
    accentMuted: 'rgba(107,79,138,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '无监督学习',
    num: 'VII',
    subtitle: '聚类、聚类评估，以及 SVD、PCA 与降维对照',
    accent: '#1f6f78',
    accentMuted: 'rgba(31,111,120,0.06)',
    tagClass: 'bg-accent text-white',
  },
  {
    title: '流水线与选型',
    num: 'VIII',
    subtitle: '把预处理和模型收成一条链路，并按任务挑选算法',
    accent: '#a65f2e',
    accentMuted: 'rgba(166,95,46,0.06)',
    tagClass: 'bg-ink text-white',
  },
];

export function sectionMeta(title: string): SectionMeta {
  return (
    sections.find((section) => section.title === title) ?? {
      title,
      num: '·',
      subtitle: '',
      accent: '#1a1a2e',
      accentMuted: 'rgba(26,26,46,0.06)',
      tagClass: 'bg-ink text-white',
    }
  );
}
