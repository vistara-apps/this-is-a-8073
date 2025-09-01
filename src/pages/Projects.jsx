import React, { useState } from 'react'
import { Plus, FolderOpen, Calendar, Users, MoreVertical } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useApp } from '../context/AppContext'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

function Projects() {
  const { state, dispatch } = useApp()
  const { projects, currentProject } = state
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  })

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      toast.error('Project name is required')
      return
    }

    dispatch({
      type: 'CREATE_PROJECT',
      payload: {
        name: formData.name,
        description: formData.description
      }
    })

    toast.success('Project created successfully!')
    setFormData({ name: '', description: '' })
    setShowCreateForm(false)
  }

  const handleSelectProject = (project) => {
    dispatch({
      type: 'SET_CURRENT_PROJECT',
      payload: project
    })
    toast.success(`Switched to project: ${project.projectName}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Projects</h1>
          <p className="text-slate-400 mt-1">
            Organize your research validation work into projects.
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Current Project Banner */}
      {currentProject && (
        <Card className="border-blue-500/20 bg-blue-500/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm text-blue-400">Current Project</p>
                <p className="font-semibold text-white">{currentProject.projectName}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Create Project Form */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Project Name *
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Quantum Computing Validation Study"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description
                </label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the project goals..."
                />
              </div>
              <div className="flex space-x-3">
                <Button type="submit">Create Project</Button>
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const isCurrentProject = currentProject?.projectId === project.projectId
          
          return (
            <Card 
              key={project.projectId}
              className={`cursor-pointer transition-all hover:shadow-lg ${
                isCurrentProject ? 'ring-2 ring-blue-500 bg-blue-500/5' : 'hover:bg-slate-750'
              }`}
              onClick={() => handleSelectProject(project)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isCurrentProject ? 'bg-blue-500' : 'bg-slate-700'
                    }`}>
                      <FolderOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white truncate">
                        {project.projectName}
                      </h3>
                      {project.description && (
                        <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                          {project.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <button className="p-1 text-slate-400 hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-xs text-slate-400">
                    <Calendar className="w-3 h-3 mr-1" />
                    Created {format(new Date(project.createdAt), 'MMM d, yyyy')}
                  </div>
                  <div className="flex items-center text-xs text-slate-400">
                    <Users className="w-3 h-3 mr-1" />
                    1 researcher
                  </div>
                </div>

                {isCurrentProject && (
                  <div className="mt-3 flex items-center text-xs text-blue-400">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Active Project
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}

        {/* Empty state */}
        {projects.length === 0 && !showCreateForm && (
          <div className="col-span-full">
            <Card className="border-dashed border-slate-600">
              <CardContent className="p-12 text-center">
                <FolderOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-300 mb-2">
                  No projects yet
                </h3>
                <p className="text-slate-500 mb-6">
                  Create your first project to start organizing your research validation work.
                </p>
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Project
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default Projects