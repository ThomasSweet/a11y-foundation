export type Phrase = string | { text: string; lang: string }
export type Prose = string | Phrase[]

export interface Answer {
  n: number
  hint: string
  what: Prose
  heard?: Prose
  shouldSay?: Prose
  criterion: string
  criterionHref: string
  caught: string
  fix: Prose
  fixLink?: { label: string; href: string }
}
