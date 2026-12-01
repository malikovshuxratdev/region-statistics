import type { RegionKey } from '@/features/regions/types'

/** Map cell type (report, 1.1-jadval). */
export type CellType = 'cluster' | 'gap' | 'lead' | 'spec'

export type Direction = { code: string; name: string; topics: number }
export type OrgCount = { name: string; topics: number }

/** One region × sector cell of the scientific-technological map. */
export type MapCell = {
  region: RegionKey
  /** Index into `ScienceMap.sectorNames`. */
  sector: number
  topics: number
  sciLq: number | null
  indLq: number | null
  sciShare: number | null
  indShare: number | null
  type: CellType | null
  /** Research directions and organisations (leadership brief) — typed cells only. */
  detail?: {
    directions?: Direction[]
    orgs?: OrgCount[]
    need?: { code: string; name: string }
    localTopics?: number
    source?: { region: RegionKey; org: string; topics: number }
    targets?: RegionKey[]
    targetNote?: string
    note?: string
  }
}

export type RegionScience = {
  /** Ilmiy ish mavzularining sanoat ehtiyojiga mosligi (indeks), 0…1. */
  index: number
  /** Topics in the 13 map sectors. */
  sectorTopics: number
  topics: number
  dsc: number
  realSector: number
  classified: number
  objectTopics: number
  objectLocal: number
  fields: string
  industryLq: { sector: number; lq: number }[]
  topResearch: { sector: number; topics: number }[]
  leadingOrgs: OrgCount[]
  balance: { topics: number; give: number; need: number; net: number; donor: boolean }
}

export type SectorTransfer = {
  potential: number
  needs: { region: RegionKey; production: number; research: number }[]
  donors: { region: RegionKey; surplus: number }[]
  providers: { name: string; region: RegionKey; topics: number }[]
  flows: { from: RegionKey; to: RegionKey; topics: number }[]
  recipients: string
  samples: { title: string; org: string }[]
}

export type SectorStats = {
  id: number
  name: string
  topics: number
  dsc: number
  orgs: number
  tashkentShare: number
  hhi: number
  /** Share of topics done in the regions that make 80% of the sector's output; null where not measured. */
  nearProduction: number | null
  leaders: OrgCount[]
  mismatch?: number
  transfer?: SectorTransfer
}

export type Flow = { sector: number; from: RegionKey; to: RegionKey; topics: number; km: number }

export type ScienceMap = {
  asOf: string
  summary: {
    topics: number
    classified: number
    index: number
    cells: Record<CellType, number>
    transfer: number
    tashkentShare: number
    horizontal: number
    within250km: number
    metallurgyNearPlants: number
  }
  structure: { name: string; output: number; topics: number }[]
  targets: { label: string; now: string; goal: string }[]
  sectorNames: string[]
  regions: Record<RegionKey, RegionScience>
  cells: MapCell[]
  sectors: SectorStats[]
  flows: Flow[]
  horizontal: Flow[]
  proposals: { title: string; content: string; kpi: string }[]
  limits: { title: string; text: string }[]
  methodology: string[]
  findings: string[]
}

/** One classified topic (no personal data). */
export type Topic = {
  title: string
  org: string
  code: string
  specialty: string
  degree: string
  sector: string
  sector2: string
  object: string
}
