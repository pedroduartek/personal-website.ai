import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { skills } from '../content/skills'
import { getSkillExperience } from '../utils/experience'
import { runCommand } from '../utils/terminalCommands'

describe('skill experience', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 7))
  })
  afterEach(() => vi.useRealTimers())

  it('counts a skill still in use up to today', () => {
    expect(getSkillExperience({ startDate: '2024-03-01' })).toEqual({
      years: 2,
      text: '2 years',
      until: undefined,
    })
  })

  it('stops counting at the end month, inclusive', () => {
    expect(
      getSkillExperience({ startDate: '2026-01-01', endDate: '2026-08' }),
    ).toEqual({ years: 0, text: '8 months', until: 'Aug 2026' })
    expect(
      getSkillExperience({ startDate: '2024-03-01', endDate: '2026-08' }),
    ).toEqual({ years: 2, text: '2 years', until: 'Aug 2026' })
  })

  it('marks Codex, GitHub Copilot and Structurizr as used until Aug 2026', () => {
    const ended = skills
      .flatMap((group) => group.skills)
      .filter((skill) => skill.endDate)
      .map((skill) => [skill.name, skill.endDate])
    expect(ended).toEqual([
      ['Structurizr', '2026-08'],
      ['Codex', '2026-08'],
      ['GitHub Copilot', '2026-08'],
    ])
  })

  it('shows the end month in the terminal skills listing', async () => {
    const output = (await runCommand('skills ai')).join('\n')
    expect(output).toContain('Codex - ~2 years (until Aug 2026)')
    expect(output).toContain('Claude - ~10 months')
    expect(output).not.toContain('Claude - ~10 months (until')
  })
})
