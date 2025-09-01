import React, { useState } from 'react'
import { Upload, Link as LinkIcon, FileText, CheckCircle, Clock, AlertCircle, Eye, Download } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { ProgressIndicator } from '../components/ui/ProgressIndicator'
import { useApp } from '../context/AppContext'
import { analyzePaper } from '../services/openai'
import toast from 'react-hot-toast'

function Papers() {
  const { state, dispatch } = useApp()
  const { papers, currentProject } = state
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    abstract: ''
  })
  const [selectedPaper, setSelectedPaper] = useState(null)

  const currentProjectPapers = papers.filter(
    paper => paper.projectId === currentProject?.projectId
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!currentProject) {
      toast.error('Please select a project first')
      return
    }

    if (!formData.title.trim()) {
      toast.error('Paper title is required')
      return
    }

    setUploading(true)

    try {
      // Add paper to state
      dispatch({
        type: 'ADD_PAPER',
        payload: {
          title: formData.title,
          abstract: formData.abstract,
          url: formData.url,
          rawText: formData.abstract // Using abstract as sample text
        }
      })

      // Find the paper we just added (it will be the last one)
      const paperId = papers.length ? papers[papers.length - 1].paperId : 'new-paper'

      toast.success('Paper added successfully!')
      
      // Start analysis
      setAnalyzing(paperId)
      const analysis = await analyzePaper(formData.abstract || formData.title, formData.title)
      
      dispatch({
        type: 'UPDATE_PAPER_ANALYSIS',
        payload: {
          paperId,
          analysis
        }
      })

      toast.success('Paper analysis completed!')
      setFormData({ title: '', url: '', abstract: '' })
      
    } catch (error) {
      toast.error('Failed to analyze paper: ' + error.message)
    } finally {
      setUploading(false)
      setAnalyzing(null)
    }
  }

  const getStatusIcon = (paper) => {
    if (analyzing === paper.paperId) {
      return <Clock className="w-4 h-4 text-yellow-400 animate-spin" />
    }
    if (paper.analysisResults) {
      return <CheckCircle className="w-4 h-4 text-green-400" />
    }
    return <AlertCircle className="w-4 h-4 text-slate-400" />
  }

  const getStatusText = (paper) => {
    if (analyzing === paper.paperId) return 'Analyzing...'
    if (paper.analysisResults) return 'Analyzed'
    return 'Pending'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Papers</h1>
          <p className="text-slate-400 mt-1">
            Analyze research papers to extract key findings and methodologies.
          </p>
        </div>
        {currentProject && (
          <div className="text-sm text-slate-400">
            Project: <span className="text-white">{currentProject.projectName}</span>
          </div>
        )}
      </div>

      {!currentProject && (
        <Card className="border-yellow-500/20 bg-yellow-500/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              <p className="text-yellow-400">
                Please select a project in the Projects section before analyzing papers.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Form */}
      {currentProject && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Paper</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Paper Title *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter the research paper title"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Paper URL (optional)
                </label>
                <Input
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://arxiv.org/abs/..."
                  type="url"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Abstract or Sample Text
                </label>
                <textarea
                  className="block w-full px-3 py-2 border border-slate-600 rounded-lg bg-slate-800 text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                  rows={4}
                  value={formData.abstract}
                  onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                  placeholder="Paste the paper abstract or a sample of the content for analysis..."
                />
              </div>

              <div className="flex space-x-3">
                <Button type="submit" disabled={uploading}>
                  {uploading ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4 mr-2" />
                      Analyze Paper
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Papers List */}
      <div className="space-y-4">
        {currentProjectPapers.map((paper) => (
          <Card key={paper.paperId} className="hover:bg-slate-750 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-white truncate">
                      {paper.title}
                    </h3>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(paper)}
                      <span className="text-sm text-slate-400">
                        {getStatusText(paper)}
                      </span>
                    </div>
                  </div>
                  
                  {paper.url && (
                    <div className="flex items-center space-x-2 mb-2">
                      <LinkIcon className="w-3 h-3 text-slate-400" />
                      <a 
                        href={paper.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-blue-400 hover:text-blue-300 truncate"
                      >
                        {paper.url}
                      </a>
                    </div>
                  )}

                  {analyzing === paper.paperId && (
                    <div className="mt-3">
                      <ProgressIndicator value={75} className="mb-2" />
                      <p className="text-sm text-slate-400">Analyzing paper content...</p>
                    </div>
                  )}

                  {paper.analysisResults && (
                    <div className="mt-3 space-y-2">
                      <p className="text-sm text-slate-300">
                        {paper.analysisResults.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {paper.analysisResults.keyFindings?.slice(0, 3).map((finding, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded"
                          >
                            {finding}
                          </span>
                        ))}
                      </div>
                      {paper.analysisResults.reproducibility && (
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-xs text-slate-400">Reproducibility Score:</span>
                          <div className="flex items-center space-x-2">
                            <ProgressIndicator 
                              value={paper.analysisResults.reproducibility.score} 
                              className="w-20"
                            />
                            <span className="text-xs text-white">
                              {paper.analysisResults.reproducibility.score}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex space-x-2 ml-4">
                  {paper.analysisResults && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedPaper(paper)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Analysis
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {currentProjectPapers.length === 0 && currentProject && (
          <Card className="border-dashed border-slate-600">
            <CardContent className="p-12 text-center">
              <FileText className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-300 mb-2">
                No papers analyzed yet
              </h3>
              <p className="text-slate-500">
                Add your first research paper to start the analysis process.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Analysis Details Modal */}
      {selectedPaper && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-screen overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedPaper.title}</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setSelectedPaper(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedPaper.analysisResults && (
                <>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Summary</h4>
                    <p className="text-slate-300">{selectedPaper.analysisResults.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Key Findings</h4>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      {selectedPaper.analysisResults.keyFindings?.map((finding, index) => (
                        <li key={index}>{finding}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Methodology</h4>
                    <p className="text-slate-300">{selectedPaper.analysisResults.methodology}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-2">Reproducibility Assessment</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-slate-400">Score:</span>
                        <ProgressIndicator 
                          value={selectedPaper.analysisResults.reproducibility?.score || 0}
                          className="flex-1 max-w-xs"
                        />
                        <span className="text-white">
                          {selectedPaper.analysisResults.reproducibility?.score || 0}%
                        </span>
                      </div>
                      {selectedPaper.analysisResults.reproducibility?.issues?.length > 0 && (
                        <div>
                          <span className="text-slate-400">Issues:</span>
                          <ul className="list-disc list-inside mt-1 text-slate-300">
                            {selectedPaper.analysisResults.reproducibility.issues.map((issue, index) => (
                              <li key={index}>{issue}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {selectedPaper.analysisResults.anomalies?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-white mb-2">Potential Anomalies</h4>
                      <ul className="list-disc list-inside space-y-1 text-red-300">
                        {selectedPaper.analysisResults.anomalies.map((anomaly, index) => (
                          <li key={index}>{anomaly}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Papers