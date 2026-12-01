import type { RegionScience } from '@/features/science/types'

export type RegionKey =
  | 'andijon'
  | 'namangan'
  | 'fergana'
  | 'karakalpakstan'
  | 'khorezm'
  | 'navoi'
  | 'surkhandarya'
  | 'tashkent-region'
  | 'syrdarya'
  | 'jizzakh'
  | 'bukhara'
  | 'kashkadarya'
  | 'tashkent-city'
  | 'samarkand'

/** One row of the project register, as in texnologik_karta.html. */
export type Project = {
  title: string
  org: string
  type: string
  field: string
  period: string
  /** So'm; null when the source has no amount. */
  amount: number | null
  /** "Potensial" in the source's "Saralash" column. */
  industry: boolean
}

export type Region = {
  key: RegionKey
  name: string
  companies: number
  /** trln so'm */
  volume: number
  /** Innovatsion xarajatlar, 2025, mlrd so'm */
  innovation: number
  /** Innovatsion tovarlar, ishlar va xizmatlar, 2025, mlrd so'm */
  output: number
  /** Ilmiy-tadqiqot va ishlanmalar xarajatlari, 2025, mlrd so'm */
  rd: number
  sectors: string[]
  tech: string
  firms: string
  researchers: number
  accepted: number
  technical: number
  organizations: { name: string; people: number }[]
  projects: Project[]
}

export type RegionsDataset = { regions: Region[] }

export type RegionSummary = Region & {
  projectCount: number
  industryCount: number
  /** 0–100, computed exactly as the source page does: potensial / jami. */
  industryShare: number
  /** Ilmiy-texnologik xarita (2026); absent if that file failed to load. */
  science?: RegionScience
  /** Ilmiy ish mavzularining sanoat ehtiyojiga mosligi (indeks), 0…1; 0 when unknown. */
  scienceIndex: number
  /** Approved dissertation topics in 2026 (all fields). */
  scienceTopics: number
}
