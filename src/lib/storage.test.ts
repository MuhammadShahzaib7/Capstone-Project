import { storage } from './storage'
import type { SavedAnalysis } from './storage'

const mockAnalysis: SavedAnalysis = {
  id: 'test-1',
  projectId: 'proj-1',
  projectName: 'Test Project',
  date: new Date().toISOString(),
  analysisType: 'UI/UX Review',
  device: 'Desktop',
  result: {
    summary: 'Test summary',
    overallScore: 75,
    categoryScores: {
      uxClarity: 80,
      accessibility: 70,
      responsiveDesign: 60,
      visualHierarchy: 90,
      interactionDesign: 75,
      contentClarity: 85,
    },
    issues: [],
    quickWins: [],
    priorityPlan: { now: [], next: [], later: [] },
    positiveFindings: ['Good contrast'],
    confidence: 0.85,
    limitations: ['Cannot test real browsers'],
  },
}

describe('storage module', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('getAnalyses', () => {
    it('returns empty array when no data exists', () => {
      expect(storage.getAnalyses()).toEqual([])
    })

    it('returns parsed data from localStorage', () => {
      localStorage.setItem('ui-evolution-analyses', JSON.stringify([mockAnalysis]))
      expect(storage.getAnalyses()).toEqual([mockAnalysis])
    })

    it('returns empty array on corrupted data', () => {
      localStorage.setItem('ui-evolution-analyses', 'not-json')
      expect(storage.getAnalyses()).toEqual([])
    })
  })

  describe('getAnalysis', () => {
    it('returns undefined if analysis not found', () => {
      expect(storage.getAnalysis('nonexistent')).toBeUndefined()
    })

    it('returns the correct analysis by id', () => {
      localStorage.setItem('ui-evolution-analyses', JSON.stringify([mockAnalysis]))
      expect(storage.getAnalysis('test-1')).toEqual(mockAnalysis)
    })
  })

  describe('saveAnalysis', () => {
    it('saves a new analysis', () => {
      storage.saveAnalysis(mockAnalysis)
      expect(storage.getAnalyses()).toHaveLength(1)
      expect(storage.getAnalyses()[0].id).toBe('test-1')
    })

    it('updates an existing analysis', () => {
      storage.saveAnalysis(mockAnalysis)
      const updated = { ...mockAnalysis, projectName: 'Updated' }
      storage.saveAnalysis(updated)
      expect(storage.getAnalyses()).toHaveLength(1)
      expect(storage.getAnalyses()[0].projectName).toBe('Updated')
    })
  })

  describe('deleteAnalysis', () => {
    it('deletes an analysis by id', () => {
      storage.saveAnalysis(mockAnalysis)
      storage.deleteAnalysis('test-1')
      expect(storage.getAnalyses()).toHaveLength(0)
    })

    it('does nothing for nonexistent id', () => {
      storage.saveAnalysis(mockAnalysis)
      storage.deleteAnalysis('nonexistent')
      expect(storage.getAnalyses()).toHaveLength(1)
    })
  })

  describe('clearAll', () => {
    it('removes all analyses', () => {
      storage.saveAnalysis(mockAnalysis)
      storage.clearAll()
      expect(storage.getAnalyses()).toEqual([])
    })
  })

  describe('custom rules', () => {
    it('returns empty array when no rules exist', () => {
      expect(storage.getCustomRules()).toEqual([])
    })

    it('saves and retrieves custom rules', () => {
      storage.saveCustomRules(['Rule 1', 'Rule 2'])
      expect(storage.getCustomRules()).toEqual(['Rule 1', 'Rule 2'])
    })

    it('returns empty array on corrupted data', () => {
      localStorage.setItem('ui-evolution-rules', 'not-json')
      expect(storage.getCustomRules()).toEqual([])
    })
  })
})
