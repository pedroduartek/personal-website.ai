// Writes public/chat-knowledge.json, which the chat API reads. Runs in the build.
import { writeFileSync } from 'node:fs'
import { buildChatKnowledge } from '../src/content/chatKnowledge'

writeFileSync(
  new URL('../public/chat-knowledge.json', import.meta.url),
  JSON.stringify(buildChatKnowledge(), null, 2),
)
