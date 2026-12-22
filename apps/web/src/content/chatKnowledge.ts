import { calculateMonthsFromDate, getExperience } from '../utils/experience'
import { conferences } from './conferences'
import { education } from './education'
import { experience } from './experience'
import { profile } from './profile'
import { projects } from './projects'
import { skills } from './skills'

export type ChatFact = { title: string; text: string }

const SITE = 'https://www.pedroduartek.com'

function month(value: string) {
  const [year, m] = value.split('-').map(Number)
  return new Date(year, m - 1, 1).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  })
}

const period = (start: string, end?: string) =>
  `${month(start)} to ${end ? month(end) : 'today'}`

function duration(start: string) {
  const months = calculateMonthsFromDate(start)
  const years = Math.floor(months / 12)
  if (years < 1) return `${months} months`
  return years === 1 ? '1 year' : `${years} years`
}

/**
 * Everything the chat may use to answer. It is built from the site content, so
 * the chat stays in step with the pages. Add here only what no page has as data.
 */
export function buildChatKnowledge(): ChatFact[] {
  return [
    {
      title: 'Profile',
      text: `${profile.name}, ${profile.role}, based in ${profile.location}. ${getExperience().text} of professional experience, since June 2020. ${profile.bio}`,
    },
    {
      title: 'Contact',
      text: `Email: ${profile.email}. LinkedIn: ${profile.linkedin} GitHub: ${profile.github} CV: ${SITE}/cv Contact form: ${SITE}/contact`,
    },
    {
      title: 'Hiring, availability, remote work and salary',
      text: `These are best discussed with Pedro directly, through the contact form: ${SITE}/contact`,
    },
    ...experience.map((job) => ({
      title: `Experience: ${job.title} at ${job.company}`,
      text: `${period(job.startDate, job.endDate)}. ${job.description.join('. ')}. Technologies: ${job.technologies.join(', ')}.`,
    })),
    ...skills.map((group) => ({
      title: `Skills: ${group.category}`,
      text: group.skills
        .map((skill) =>
          skill.endDate
            ? `${skill.name} (${period(skill.startDate, skill.endDate)}, no longer in use)`
            : `${skill.name} (${duration(skill.startDate)}, since ${month(skill.startDate)})`,
        )
        .join('; '),
    })),
    ...education.map((item) => ({
      title: `Education: ${item.institution}`,
      text: `${item.degree} in ${item.field}, ${period(item.startDate, item.endDate)}.${item.gpa ? ` GPA ${item.gpa}.` : ''} ${(item.achievements ?? []).join('. ')}`,
    })),
    ...conferences.map((item) => ({
      title: `Conference: ${item.name}`,
      text: `${item.type}, ${month(item.date)}, ${item.location}. ${item.description ?? ''}`,
    })),
    ...projects.map((project) => ({
      title: `Project: ${project.title}`,
      text: `${project.description} ${project.approach} Technologies: ${project.technologies.join(', ')}. Page: ${SITE}/projects/${project.slug}${project.links?.demo ? ` Website: ${project.links.demo}` : ''}${project.links?.github ? ` Code: ${project.links.github}` : ''}`,
    })),
    {
      title: 'How he works',
      text: 'He likes turning messy technical problems into systems that are easier to reason about, change and trust, and asks early about ownership, failure modes and simplicity. He helps junior and mid-level engineers grow through technical sessions and code reviews. He cares about user experience and takes part in product and UX discussions, even as a backend engineer.',
    },
    {
      title: 'Outside work',
      text: 'Fishing, riding his motorcycle and cooking. He also runs a Home Assistant smart home as a personal lab for automation and reliability.',
    },
  ]
}
