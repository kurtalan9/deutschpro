import { describe, expect, test } from 'vitest'
import { answerCurrent, createQueue, interleave, isFinished } from './queue'

describe('seans kuyruğu', () => {
  test('yanlış madde aynı seansta yeniden sorulur', () => {
    const state = answerCurrent(createQueue(['a', 'b', 'c', 'd', 'e']), false)
    expect(state.pending).toEqual(['b', 'c', 'd', 'a', 'e'])
    expect(state.missed).toEqual(['a'])
  })
  test('tek madde bile doğru yanıtlanmadan bitmez', () => {
    const wrong = answerCurrent(createQueue(['a']), false)
    expect(isFinished(wrong)).toBe(false)
    expect(isFinished(answerCurrent(wrong, true))).toBe(true)
  })
  test('aynı madde iki kez kaçırılsa da listede bir kez görünür', () => {
    const twice = answerCurrent(answerCurrent(createQueue(['a']), false), false)
    expect(twice.missed).toEqual(['a'])
  })
  test('karma seans türleri dönüşümlü dizer', () => {
    expect(interleave([['a1', 'a2', 'a3'], ['b1'], ['c1', 'c2']], 5)).toEqual(['a1', 'b1', 'c1', 'a2', 'c2'])
  })
})
