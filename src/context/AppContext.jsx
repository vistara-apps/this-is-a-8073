import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user_1',
    email: 'researcher@example.com',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString()
  },
  projects: [],
  papers: [],
  simulations: [],
  reports: [],
  currentProject: null,
  loading: false
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    
    case 'CREATE_PROJECT':
      const newProject = {
        projectId: uuidv4(),
        userId: state.user.userId,
        projectName: action.payload.name,
        description: action.payload.description || '',
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        projects: [...state.projects, newProject],
        currentProject: newProject
      }
    
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload }
    
    case 'ADD_PAPER':
      const paper = {
        paperId: uuidv4(),
        projectId: state.currentProject?.projectId,
        title: action.payload.title,
        abstract: action.payload.abstract || '',
        url: action.payload.url || '',
        analysisResults: action.payload.analysisResults || null,
        rawText: action.payload.rawText || '',
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        papers: [...state.papers, paper]
      }
    
    case 'UPDATE_PAPER_ANALYSIS':
      return {
        ...state,
        papers: state.papers.map(paper =>
          paper.paperId === action.payload.paperId
            ? { ...paper, analysisResults: action.payload.analysis }
            : paper
        )
      }
    
    case 'ADD_SIMULATION':
      const simulation = {
        simulationId: uuidv4(),
        projectId: state.currentProject?.projectId,
        simulationConfig: action.payload.config,
        simulationResults: action.payload.results || null,
        status: action.payload.status || 'pending',
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        simulations: [...state.simulations, simulation]
      }
    
    case 'UPDATE_SIMULATION':
      return {
        ...state,
        simulations: state.simulations.map(sim =>
          sim.simulationId === action.payload.simulationId
            ? { ...sim, ...action.payload.updates }
            : sim
        )
      }
    
    case 'ADD_REPORT':
      const report = {
        reportId: uuidv4(),
        projectId: state.currentProject?.projectId,
        reportContent: action.payload.content,
        generatedAt: new Date().toISOString()
      }
      return {
        ...state,
        reports: [...state.reports, report]
      }
    
    case 'LOAD_DATA':
      return { ...state, ...action.payload }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('physicsai-data')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        dispatch({ type: 'LOAD_DATA', payload: parsedData })
      } catch (error) {
        console.error('Failed to load saved data:', error)
      }
    }
  }, [])

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('physicsai-data', JSON.stringify(state))
  }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}