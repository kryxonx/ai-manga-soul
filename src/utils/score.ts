import type { Dimension, Pole, Question, ScoreResult } from '../types'

const DIMENSIONS: Dimension[] = ['EI', 'SN', 'TF', 'JP']

// 每个维度的两极字母与中文含义
const DIMENSION_META: Record<Dimension, {
  first: Pole // 维度第一个字母（E / S / T / J）
  second: Pole // 维度第二个字母（I / N / F / P）
  firstMeaning: string
  secondMeaning: string
}> = {
  EI: { first: 'E', second: 'I', firstMeaning: '外向', secondMeaning: '内向' },
  SN: { first: 'S', second: 'N', firstMeaning: '实感', secondMeaning: '直觉' },
  TF: { first: 'T', second: 'F', firstMeaning: '思考', secondMeaning: '情感' },
  JP: { first: 'J', second: 'P', firstMeaning: '判断', secondMeaning: '感知' },
}

/**
 * 计分：遍历全部答案，每题按选项标注的 pole 字母给对应维度加 1 分。
 * 注意：不能按 A/B 位置计分 —— 问卷中部分题目 A 是 N、B 是 S（如第 2 题），
 * 以文档括号里的字母为准才符合题意。
 */
export function calculateScore(
  answers: number[], // 与 questions 等长，元素是用户选的选项下标 0 / 1
  questionList: Question[],
): ScoreResult {
  const counts: Record<Dimension, Record<'first' | 'second', number>> = {
    EI: { first: 0, second: 0 },
    SN: { first: 0, second: 0 },
    TF: { first: 0, second: 0 },
    JP: { first: 0, second: 0 },
  }

  answers.forEach((choice, index) => {
    const q = questionList[index]
    if (!q) return
    const option = q.options[choice]
    if (!option) return
    const meta = DIMENSION_META[q.dimension]
    if (option.pole === meta.first) counts[q.dimension].first += 1
    else if (option.pole === meta.second) counts[q.dimension].second += 1
  })

  const scores = {} as ScoreResult['scores']
  const dimensionSummary: ScoreResult['dimensionSummary'] = []
  let type = ''

  for (const dim of DIMENSIONS) {
    const meta = DIMENSION_META[dim]
    const first = counts[dim].first
    const second = counts[dim].second
    // 平局时取维度第一个字母（E / S / T / J），与主流 MBTI 测试一致
    const winner: Pole = first >= second ? meta.first : meta.second

    scores[dim] = { positive: first, negative: second, winner }
    type += winner
    dimensionSummary.push({
      dimension: dim,
      name: dim,
      winner,
      meaning: winner === meta.first ? meta.firstMeaning : meta.secondMeaning,
    })
  }

  return { type, scores, dimensionSummary }
}
