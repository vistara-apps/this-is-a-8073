import React, { useState } from 'react'
import { FileBarChart, Download, Eye, Plus, Calendar, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useApp } from '../context/AppContext'
import { generateReport } from '../services/openai'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

function Reports() {
  const { state, dispatch } = useApp()
  const { reports, papers, simulations, currentProject } = state
  const [generating, setGenerating] = useState(false)
  const [selectedReport, setSelectedReport] = useState(null)

  const currentProjectReports = reports.filter(
    report => report.projectId === currentProject?.projectId
  )

  const currentProjectPapers = papers.filter(
    paper => paper.projectId === currentProject?.projectId
  )

  const currentProjectSimulations = simulations.filter(
    sim => sim.projectId === currentProject?.projectId
  )

  const handleGenerateReport = async () => {
    if (!currentProject) {
      toast.error('Please select a project first')
      return
    }

    if (currentProjectPapers.length === 0 && currentProjectSimulations.length === 0) {
      toast.error('Please add papers or simulations before generating a report')
      return
    }

    setGenerating(true)

    try {
      const reportContent = await generateReport(
        currentProjectPapers,
        currentProjectSimulations,
        currentProject.projectName
      )

      dispatch({
        type: 'ADD_REPORT',
        payload: {
          content: reportContent
        }
      })

      toast.success('Report generated successfully!')
    } catch (error) {
      toast.error('Failed to generate report: ' + error.message)
    } finally {
      setGenerating(false)
    }
  }

  const downloadReport = (report) => {
    const blob = new Blob([report.reportContent], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `validation-report-${format(new Date(report.generatedAt), 'yyyy-MM-dd')}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Report downloaded!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Reports</h1>
          <p className="text-slate-400 mt-1">
            Generate comprehensive validation reports from your research analysis.
          </p>
        </div>
        {currentProject && (
          <div className="flex items-center space-x-4">
            <div className="text-sm text-slate-400">
              Project: <span className="text-white">{currentProject.projectName}</span>
            </div>
            <Button 
              onClick={handleGenerateReport}
              disabled={generating}
            >
              {generating ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Generate Report
                </>
              )}
            </Button>
          </div>
        )}
      </div>

      {!currentProject && (
        <Card className="border-yellow-500/20 bg-yellow-500/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <FileBarChart className="w-5 h-5 text-yellow-400" />
              <p className="text-yellow-400">
                Please select a project in the Projects section before generating reports.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Project Summary */}
      {currentProject && (
        <Card>
          <CardHeader>
            <CardTitle>Project Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{currentProjectPapers.length}</div>
                <div className="text-sm text-slate-400">Papers Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{currentProjectSimulations.length}</div>
                <div className="text-sm text-slate-400">Simulations Run</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{currentProjectReports.length}</div>
                <div className="text-sm text-slate-400">Reports Generated</div>
              </div>
            </div>
            
            {(currentProjectPapers.length > 0 || currentProjectSimulations.length > 0) && (
              <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
                <h4 className="font-medium text-white mb-3">Ready for Report Generation</h4>
                <div className="space-y-2 text-sm">
                  {currentProjectPapers.length > 0 && (
                    <p className="text-slate-300">
                      • {currentProjectPapers.filter(p => p.analysisResults).length} of {currentProjectPapers.length} papers have been analyzed
                    </p>
                  )}
                  {currentProjectSimulations.length > 0 && (
                    <p className="text-slate-300">
                      • {currentProjectSimulations.filter(s => s.status === 'completed').length} of {currentProjectSimulations.length} simulations have completed
                    </p>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Reports List */}
      <div className="space-y-4">
        {currentProjectReports.map((report) => (
          <Card key={report.reportId} className="hover:bg-slate-750 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <FileBarChart className="w-5 h-5 text-purple-400" />
                    <h3 className="text-lg font-semibold text-white">
                      Validation Report
                    </h3>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-slate-400 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Generated {format(new Date(report.generatedAt), 'MMM d, yyyy')}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{format(new Date(report.generatedAt), 'h:mm a')}</span>
                    </div>
                  </div>

                  <div className="text-sm text-slate-300">
                    <p className="line-clamp-3">
                      {report.reportContent.slice(0, 200)}...
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded">
                      {currentProjectPapers.length} Papers
                    </span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded">
                      {currentProjectSimulations.length} Simulations
                    </span>
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded">
                      PDF Ready
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2 ml-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedReport(report)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => downloadReport(report)}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {currentProjectReports.length === 0 && currentProject && (
          <Card className="border-dashed border-slate-600">
            <CardContent className="p-12 text-center">
              <FileBarChart className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-300 mb-2">
                No reports generated yet
              </h3>
              <p className="text-slate-500 mb-6">
                Generate your first validation report from analyzed papers and simulations.
              </p>
              {(currentProjectPapers.length > 0 || currentProjectSimulations.length > 0) ? (
                <Button onClick={handleGenerateReport} disabled={generating}>
                  {generating ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Generate First Report
                    </>
                  )}
                </Button>
              ) : (
                <p className="text-slate-500">
                  Add papers or simulations to this project first.
                </p>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Report Viewer Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-screen overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Validation Report</CardTitle>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => downloadReport(selectedReport)}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedReport(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-slate-300 text-sm leading-relaxed">
                  {selectedReport.reportContent}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Reports