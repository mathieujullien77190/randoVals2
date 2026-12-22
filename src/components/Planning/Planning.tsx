import { useEffect, useState } from 'react'
import type { Filters } from '@/components/Filters'
import { fetchRows, fetchTabs } from '@/lib/sheets'
import PlanningUI from './UI'
import { DEFAULT_FILTERS } from './constants'
import { categoriesOf, filterDays, formatDay, mergeSheets, toDays, yearsOf } from './helpers'
import type { Day, PlanningProps } from './types'

const Planning = ({ seasons }: PlanningProps) => {
  const [sheets, setSheets] = useState<Day[][]>([])
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const loadSeason = async (seasonId: string): Promise<Day[][]> => {
      const tabs = await fetchTabs(seasonId, controller.signal)
      return Promise.all(
        tabs
          .filter((tab) => !/^copie /i.test(tab.name))
          .map(async (tab) => toDays(await fetchRows(seasonId, tab.gid, controller.signal))),
      )
    }

    const load = async () => {
      try {
        const nextSheets = (await Promise.all(seasons.map((season) => loadSeason(season.id)))).flat()
        if (controller.signal.aborted) return
        setSheets(nextSheets)
        const now = new Date()
        setUpdatedAt(`${formatDay(now)} à ${now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`)
      } catch (cause) {
        if (controller.signal.aborted) return
        setError(`Lecture impossible : ${cause instanceof Error ? cause.message : String(cause)}`)
      }
      setLoading(false)
    }

    void load()
    return () => controller.abort()
  }, [seasons])

  const handleFilterChange = (changes: Partial<Filters>) => {
    // Choisir une date montre aussi les randos passées.
    const picksDate = Boolean(changes.year || changes.quarter || changes.from || changes.to)
    setFilters((current) => ({ ...current, ...(picksDate && { period: 'all' }), ...changes }))
  }

  const allDays = mergeSheets(sheets)
  const days = filterDays(allDays, filters, new Date())

  return (
    <PlanningUI
      years={yearsOf(allDays)}
      categories={categoriesOf(allDays)}
      filters={filters}
      days={days}
      count={days.reduce((total, day) => total + day.hikes.length, 0)}
      loading={loading}
      error={error}
      updatedAt={updatedAt}
      onFilterChange={handleFilterChange}
      onReset={() => setFilters(DEFAULT_FILTERS)}
    />
  )
}

export default Planning
