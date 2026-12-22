import { describe, expect, it } from 'vitest'
import { buildChatKnowledge } from '../content/chatKnowledge'
import { experience } from '../content/experience'
import { projects } from '../content/projects'

describe('chat knowledge', () => {
  const facts = buildChatKnowledge()

  it('covers every project and job, with nothing missing', () => {
    const titles = facts.map((fact) => fact.title)
    for (const project of projects) {
      expect(titles).toContain(`Project: ${project.title}`)
    }
    for (const job of experience) {
      expect(titles).toContain(`Experience: ${job.title} at ${job.company}`)
    }
    expect(JSON.stringify(facts)).not.toMatch(/undefined|NaN|Invalid Date/)
  })

  it('fits what the chat API accepts', () => {
    expect(JSON.stringify(facts).length).toBeLessThan(20_000)
  })
})
