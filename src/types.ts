// 四个 MBTI 维度：能量来源 / 信息感知 / 决策方式 / 生活态度
export type Dimension = 'EI' | 'SN' | 'TF' | 'JP'

// 单个维度的两极字母
export type Pole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'

// 一道题的选项：文案 + 该选项贡献的维度字母
export interface QuestionOption {
  label: string
  pole: Pole
}

// 一道题：固定两个选项，分别对应同一维度的两极
export interface Question {
  id: number
  text: string
  dimension: Dimension
  options: [QuestionOption, QuestionOption]
}

// 一部 AI 漫剧的主角条目
export interface DramaCharacter {
  id: number
  title: string // 剧名
  character: string // 主角名
  mbti: string // 四字母类型
  tagline: string // 一句话人设
  description: string // 剧情简介
  tags: string[] // 风格标签
  color: string // 主题霓虹色（十六进制）
  archetype: string // 人设原型关键词
}

// 计分结果：每个维度的两极分数与最终字母
export interface ScoreResult {
  type: string // 例如 INFP
  scores: Record<Dimension, { positive: number; negative: number; winner: Pole }>
  dimensionSummary: Array<{
    dimension: Dimension
    name: string
    winner: Pole
    meaning: string
  }>
}
