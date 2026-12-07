/**
 * Calculate years and months of experience since March 2020
 */
export function getExperience(): {
  years: number
  months: number
  text: string
} {
  const startDate = new Date(2020, 5, 1) // June 2020 (month is 0-indexed)
  const currentDate = new Date()

  let years = currentDate.getFullYear() - startDate.getFullYear()
  let months = currentDate.getMonth() - startDate.getMonth()

  if (months < 0) {
    years--
    months += 12
  }

  const text =
    months > 0
      ? `${years} years and ${months} month${months !== 1 ? 's' : ''}`
      : `${years} years`

  return { years, months, text }
}

/**
 * Calculate years from a given start date to current date
 * @param startDate - ISO date string (e.g., '2020-03-01')
 * @param current - end of the period, today by default
 * @returns Number of full years
 */
export function calculateYearsFromDate(
  startDate: string,
  current: Date = new Date(),
): number {
  const start = new Date(startDate)

  let years = current.getFullYear() - start.getFullYear()
  const monthDiff = current.getMonth() - start.getMonth()

  // If we haven't reached the anniversary month yet this year, subtract one year
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && current.getDate() < start.getDate())
  ) {
    years--
  }

  return Math.max(0, years)
}

/**
 * Calculate full months from a given start date to current date.
 * Used to display sub-year experience in months instead of "0 years".
 * @param startDate - ISO date string (e.g., '2026-02-01')
 * @param current - end of the period, today by default
 * @returns Number of full months
 */
export function calculateMonthsFromDate(
  startDate: string,
  current: Date = new Date(),
): number {
  const start = new Date(startDate)

  let months =
    (current.getFullYear() - start.getFullYear()) * 12 +
    (current.getMonth() - start.getMonth())

  if (current.getDate() < start.getDate()) {
    months--
  }

  return Math.max(0, months)
}

/**
 * Experience with a skill, from its start date to its end month (inclusive)
 * or to today when it is still in use.
 * @param skill - startDate as 'YYYY-MM-DD', endDate as 'YYYY-MM'
 */
export function getSkillExperience(skill: {
  startDate: string
  endDate?: string
}): { years: number; text: string; until?: string } {
  let end = new Date()
  let until: string | undefined
  if (skill.endDate) {
    const [year, month] = skill.endDate.split('-').map(Number)
    end = new Date(year, month, 1)
    until = new Date(year, month - 1, 1).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
    })
  }

  const years = calculateYearsFromDate(skill.startDate, end)
  if (years >= 1) {
    return { years, text: years === 1 ? '1 year' : `${years} years`, until }
  }
  const months = Math.max(1, calculateMonthsFromDate(skill.startDate, end))
  return { years, text: months === 1 ? '1 month' : `${months} months`, until }
}
