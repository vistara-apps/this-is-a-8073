import React, { useState } from 'react'
import { Play, Pause, Square, Settings, TrendingUp, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { ProgressIndicator } from '../components/ui/ProgressIndicator'
import { useApp } from '../context/AppContext'
import toast from 'react-hot-toast'

function Simulations() {
  const { state, dispatch } = useApp()
  const { simulations, papers, currentProject } = state
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [runningSimulations, setRunningSimulations] = useState(new Set())
  const [formData, setFormData] = useState({
    name: '',
    basePaper: '',
    parameters: {
      temperature: '300',
      pressure: '1',
      timeStep: '0.001',
      iterations: '10000'
    },
    description: ''
  })

  const currentProjectSimulations = simulations.filter(
    sim => sim.projectId === currentProject?.projectId
  )

  const currentProjectPapers = papers.filter(
    paper => paper.projectId === currentProject?.projectId
  )

  const handleCreateSimulation = (e) => {
    e.preventDefault()
    
    if (!currentProject) {
      toast.error('Please select a project first')
      return
    }

    if (!formData.name.trim()) {
      toast.error('Simulation name is required')
      return
    }

    const simulationConfig = {
      name: formData.name,
      basePaper: formData.basePaper,
      parameters: formData.parameters,
      description: formData.description,
      type: 'physics_validation'
    }

    dispatch({
      type: 'ADD_SIMULATION',
      payload: {
        config: simulationConfig,
        status: 'configured'
      }
    })

    toast.success('Simulation created successfully!')
    setFormData({
      name: '',
      basePaper: '',
      parameters: {
        temperature: '300',
        pressure: '1',
        timeStep: '0.001',
        iterations: '10000'
      },
      description: ''
    })
    setShowCreateForm(false)
  }

  const runSimulation = async (simulation) => {
    setRunningSimulations(prev => new Set([...prev, simulation.simulationId]))
    
    dispatch({
      type: 'UPDATE_SIMULATION',
      payload: {
        simulationId: simulation.simulationId,
        updates: { status: 'running', startTime: new Date().toISOString() }
      }
    })

    toast.success('Simulation started!')

    // Simulate running time
    setTimeout(() => {
      const mockResults = {
        convergence: Math.random() * 0.3 + 0.7, // 70-100%
        accuracy: Math.random() * 0.2 + 0.8, // 80-100%
        iterations: parseInt(simulation.simulationConfig.parameters.iterations),
        finalTemperature: parseFloat(simulation.simulationConfig.parameters.temperature) + (Math.random() - 0.5) * 10,
        energy: Math.random() * 1000 + 500,
        warnings: Math.random() > 0.7 ? ['Parameter deviation detected'] : [],
        dataPoints: Array.from({ length: 50 }, (_, i) => ({
          step: i * 200,
          energy: Math.sin(i * 0.1) * 100 + 500 + Math.random() * 20,
          temperature: parseFloat(simulation.simulationConfig.parameters.temperature) + Math.sin(i * 0.2) * 5
        }))
      }

      dispatch({
        type: 'UPDATE_SIMULATION',
        payload: {
          simulationId: simulation.simulationId,
          updates: { 
            status: 'completed', 
            simulationResults: mockResults,
            completedAt: new Date().toISOString()
          }
        }
      })

      setRunningSimulations(prev => {
        const newSet = new Set(prev)
        newSet.delete(simulation.simulationId)
        return newSet
      })

      toast.success('Simulation completed!')
    }, 5000 + Math.random() * 5000) // 5-10 seconds
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-blue-400'
      case 'completed': return 'text-green-400'
      case 'failed': return 'text-red-400'
      default: return 'text-slate-400'
    }
  }

  const getStatusIcon = (simulation) => {
    if (runningSimulations.has(simulation.simulationId)) {
      return <Play className="w-4 h-4 text-blue-400 animate-pulse" />
    }
    
    switch (simulation.status) {
      case 'running':
        return <Play className="w-4 h-4 text-blue-400" />
      case 'completed':
        return <Square className="w-4 h-4 text-green-400" />
      case 'failed':
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      default:
        return <Pause className="w-4 h-4 text-slate-400" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Simulations</h1>
          <p className="text-slate-400 mt-1">
            Run computational simulations to validate experimental results.
          </p>
        </div>
        {currentProject && (
          <div className="flex items-center space-x-4">
            <div className="text-sm text-slate-400">
              Project: <span className="text-white">{currentProject.projectName}</span>
            </div>
            <Button onClick={() => setShowCreateForm(true)}>
              <Settings className="w-4 h-4 mr-2" />
              New Simulation
            </Button>
          </div>
        )}
      </div>

      {!currentProject && (
        <Card className="border-yellow-500/20 bg-yellow-500/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <p className="text-yellow-400">
                Please select a project in the Projects section before creating simulations.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Create Simulation Form */}
      {showCreateForm && currentProject && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Simulation</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateSimulation} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Simulation Name *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Particle Collision Validation"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Base Paper
                  </label>
                  <select
                    value={formData.basePaper}
                    onChange={(e) => setFormData({ ...formData, basePaper: e.target.value })}
                    className="block w-full px-3 py-2 border border-slate-600 rounded-lg bg-slate-800 text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a paper (optional)</option>
                    {currentProjectPapers.map(paper => (
                      <option key={paper.paperId} value={paper.paperId}>
                        {paper.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description
                </label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of what this simulation tests..."
                />
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-300 mb-3">Simulation Parameters</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Temperature (K)</label>
                    <Input
                      type="number"
                      value={formData.parameters.temperature}
                      onChange={(e) => setFormData({
                        ...formData,
                        parameters: { ...formData.parameters, temperature: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Pressure (atm)</label>
                    <Input
                      type="number"
                      step="0.1"
                      value={formData.parameters.pressure}
                      onChange={(e) => setFormData({
                        ...formData,
                        parameters: { ...formData.parameters, pressure: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Time Step</label>
                    <Input
                      type="number"
                      step="0.0001"
                      value={formData.parameters.timeStep}
                      onChange={(e) => setFormData({
                        ...formData,
                        parameters: { ...formData.parameters, timeStep: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Iterations</label>
                    <Input
                      type="number"
                      value={formData.parameters.iterations}
                      onChange={(e) => setFormData({
                        ...formData,
                        parameters: { ...formData.parameters, iterations: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button type="submit">Create Simulation</Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Simulations List */}
      <div className="space-y-4">
        {currentProjectSimulations.map((simulation) => (
          <Card key={simulation.simulationId} className="hover:bg-slate-750 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">
                      {simulation.simulationConfig.name}
                    </h3>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(simulation)}
                      <span className={`text-sm capitalize ${getStatusColor(simulation.status)}`}>
                        {runningSimulations.has(simulation.simulationId) ? 'Running' : simulation.status}
                      </span>
                    </div>
                  </div>

                  {simulation.simulationConfig.description && (
                    <p className="text-slate-400 text-sm mb-3">
                      {simulation.simulationConfig.description}
                    </p>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-xs text-slate-400">Temperature</span>
                      <p className="text-sm text-white">{simulation.simulationConfig.parameters.temperature}K</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Pressure</span>
                      <p className="text-sm text-white">{simulation.simulationConfig.parameters.pressure} atm</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Time Step</span>
                      <p className="text-sm text-white">{simulation.simulationConfig.parameters.timeStep}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Iterations</span>
                      <p className="text-sm text-white">{simulation.simulationConfig.parameters.iterations}</p>
                    </div>
                  </div>

                  {runningSimulations.has(simulation.simulationId) && (
                    <div className="mb-4">
                      <ProgressIndicator value={Math.random() * 100} className="mb-2" />
                      <p className="text-sm text-slate-400">Running simulation...</p>
                    </div>
                  )}

                  {simulation.simulationResults && (
                    <div className="mt-4 p-4 bg-slate-700/50 rounded-lg">
                      <h4 className="font-medium text-white mb-3">Results</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <span className="text-xs text-slate-400">Convergence</span>
                          <div className="flex items-center space-x-2 mt-1">
                            <ProgressIndicator 
                              value={simulation.simulationResults.convergence * 100} 
                              className="flex-1"
                            />
                            <span className="text-sm text-white">
                              {Math.round(simulation.simulationResults.convergence * 100)}%
                            </span>
                          </div>
                        </div>
                        <div>
                          <span className="text-xs text-slate-400">Accuracy</span>
                          <div className="flex items-center space-x-2 mt-1">
                            <ProgressIndicator 
                              value={simulation.simulationResults.accuracy * 100} 
                              className="flex-1"
                            />
                            <span className="text-sm text-white">
                              {Math.round(simulation.simulationResults.accuracy * 100)}%
                            </span>
                          </div>
                        </div>
                        <div>
                          <span className="text-xs text-slate-400">Final Energy</span>
                          <p className="text-sm text-white mt-1">
                            {Math.round(simulation.simulationResults.energy)} J
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-slate-400">Final Temp</span>
                          <p className="text-sm text-white mt-1">
                            {Math.round(simulation.simulationResults.finalTemperature)}K
                          </p>
                        </div>
                      </div>
                      
                      {simulation.simulationResults.warnings?.length > 0 && (
                        <div className="mt-3">
                          <div className="flex items-center space-x-2 mb-2">
                            <AlertTriangle className="w-4 h-4 text-yellow-400" />
                            <span className="text-sm text-yellow-400">Warnings</span>
                          </div>
                          <ul className="text-sm text-slate-300 space-y-1">
                            {simulation.simulationResults.warnings.map((warning, index) => (
                              <li key={index}>• {warning}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex space-x-2 ml-4">
                  {simulation.status === 'configured' && (
                    <Button 
                      size="sm"
                      onClick={() => runSimulation(simulation)}
                      disabled={runningSimulations.has(simulation.simulationId)}
                    >
                      <Play className="w-4 h-4 mr-1" />
                      Run
                    </Button>
                  )}
                  {simulation.simulationResults && (
                    <Button variant="outline" size="sm">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      View Data
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {currentProjectSimulations.length === 0 && currentProject && (
          <Card className="border-dashed border-slate-600">
            <CardContent className="p-12 text-center">
              <Settings className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-300 mb-2">
                No simulations configured yet
              </h3>
              <p className="text-slate-500 mb-6">
                Create your first simulation to validate experimental results.
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Settings className="w-4 h-4 mr-2" />
                Create First Simulation
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default Simulations