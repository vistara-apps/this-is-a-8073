import React from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Beaker, 
  FileBarChart, 
  TrendingUp,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ProgressIndicator } from '../components/ui/ProgressIndicator'
import { useApp } from '../context/AppContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const mockAnalyticsData = [
  { month: 'Jan', papers: 12, simulations: 8, reports: 5 },
  { month: 'Feb', papers: 19, simulations: 15, reports: 8 },
  { month: 'Mar', papers: 15, simulations: 12, reports: 7 },
  { month: 'Apr', papers: 25, simulations: 18, reports: 12 },
  { month: 'May', papers: 22, simulations: 20, reports: 15 },
  { month: 'Jun', papers: 30, simulations: 25, reports: 18 }
]

const mockAccuracyData = [
  { day: 'Mon', accuracy: 94 },
  { day: 'Tue', accuracy: 96 },
  { day: 'Wed', accuracy: 92 },
  { day: 'Thu', accuracy: 98 },
  { day: 'Fri', accuracy: 95 },
  { day: 'Sat', accuracy: 97 },
  { day: 'Sun', accuracy: 99 }
]

function Dashboard() {
  const { state } = useApp()
  const { projects, papers, simulations, reports } = state

  const stats = [
    {
      name: 'Papers Analyzed',
      value: papers.length,
      change: '+12%',
      changeType: 'positive',
      icon: FileText,
      href: '/papers'
    },
    {
      name: 'Simulations Run',
      value: simulations.length,
      change: '+8%',
      changeType: 'positive',
      icon: Beaker,
      href: '/simulations'
    },
    {
      name: 'Reports Generated',
      value: reports.length,
      change: '+15%',
      changeType: 'positive',
      icon: FileBarChart,
      href: '/reports'
    },
    {
      name: 'Validation Accuracy',
      value: '96.5%',
      change: '+2.3%',
      changeType: 'positive',
      icon: TrendingUp,
      href: '/'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'paper',
      title: 'Quantum Computing Advances paper analyzed',
      time: '2 hours ago',
      status: 'completed',
      icon: CheckCircle
    },
    {
      id: 2,
      type: 'simulation',
      title: 'Particle collision simulation running',
      time: '4 hours ago',
      status: 'running',
      icon: Activity
    },
    {
      id: 3,
      type: 'report',
      title: 'Validation report generated',
      time: '6 hours ago',
      status: 'completed',
      icon: CheckCircle
    },
    {
      id: 4,
      type: 'error',
      title: 'Simulation error detected',
      time: '8 hours ago',
      status: 'error',
      icon: AlertCircle
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">
            Welcome back! Here's what's happening with your research.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Clock className="w-4 h-4 mr-2" />
            View History
          </Button>
          <Link to="/papers">
            <Button size="sm">
              + Analyze Paper
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link key={stat.name} to={stat.href}>
              <Card className="hover:bg-slate-750 transition-colors cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon className="h-8 w-8 text-blue-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-slate-400 truncate">
                          {stat.name}
                        </dt>
                        <dd className="flex items-baseline">
                          <div className="text-2xl font-semibold text-white">
                            {stat.value}
                          </div>
                          <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                            stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {stat.change}
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Analytics Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Research Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockAnalyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px'
                    }}
                  />
                  <Line type="monotone" dataKey="papers" stroke="#3B82F6" strokeWidth={2} />
                  <Line type="monotone" dataKey="simulations" stroke="#10B981" strokeWidth={2} />
                  <Line type="monotone" dataKey="reports" stroke="#F59E0B" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Accuracy Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Validation Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockAccuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" domain={[90, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="accuracy" fill="#8B5CF6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-700/50">
                      <Icon className={`w-5 h-5 ${
                        activity.status === 'completed' ? 'text-green-400' :
                        activity.status === 'running' ? 'text-blue-400' :
                        'text-red-400'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {activity.title}
                        </p>
                        <p className="text-xs text-slate-400">
                          {activity.time}
                        </p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        activity.status === 'completed' ? 'bg-green-100 text-green-800' :
                        activity.status === 'running' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {activity.status}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/papers" className="block">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Analyze New Paper
              </Button>
            </Link>
            <Link to="/simulations" className="block">
              <Button variant="outline" className="w-full justify-start">
                <Beaker className="w-4 h-4 mr-2" />
                Run Simulation
              </Button>
            </Link>
            <Link to="/reports" className="block">
              <Button variant="outline" className="w-full justify-start">
                <FileBarChart className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </Link>
            <Link to="/projects" className="block">
              <Button variant="outline" className="w-full justify-start">
                + Create Project
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard