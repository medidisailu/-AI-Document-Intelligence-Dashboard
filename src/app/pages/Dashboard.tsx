import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Settings as SettingsIcon,
  Search,
  Bell,
  User,
  Upload,
  TrendingUp,
  Clock,
  CheckCircle2,
  Brain,
  Moon,
  Sun,
  ChevronRight,
  Menu
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { useTheme } from 'next-themes';
import { Badge } from '../components/ui/badge';

const mockDocuments = [
  { id: '1', name: 'Q4 Financial Report.pdf', uploadedAt: '2 hours ago', status: 'analyzed', type: 'PDF' },
  { id: '2', name: 'Sales Data 2024.xlsx', uploadedAt: '5 hours ago', status: 'analyzed', type: 'Excel' },
  { id: '3', name: 'Product Images.jpg', uploadedAt: '1 day ago', status: 'analyzed', type: 'Image' },
  { id: '4', name: 'Market Research.pdf', uploadedAt: '2 days ago', status: 'analyzed', type: 'PDF' },
];

const chartData = [
  { month: 'Jan', documents: 12, insights: 45 },
  { month: 'Feb', documents: 19, insights: 67 },
  { month: 'Mar', documents: 15, insights: 52 },
  { month: 'Apr', documents: 25, insights: 89 },
  { month: 'May', documents: 22, insights: 78 },
  { month: 'Jun', documents: 30, insights: 112 },
];

const categoryData = [
  { name: 'Financial', value: 35, color: '#3b82f6' },
  { name: 'Sales', value: 28, color: '#8b5cf6' },
  { name: 'Marketing', value: 20, color: '#06b6d4' },
  { name: 'Operations', value: 17, color: '#10b981' },
];

const insightsData = [
  { time: '00:00', value: 20 },
  { time: '04:00', value: 35 },
  { time: '08:00', value: 65 },
  { time: '12:00', value: 85 },
  { time: '16:00', value: 75 },
  { time: '20:00', value: 45 },
];

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, setTheme } = useTheme();

  const location = useLocation();
  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', active: location.pathname === '/dashboard' },
    { name: 'Documents', icon: FileText, href: '/documents', active: location.pathname === '/documents' },
    { name: 'AI Chat', icon: MessageSquare, href: '/chat/1', active: location.pathname.startsWith('/chat') },
    { name: 'Upload', icon: Upload, href: '/upload', active: location.pathname === '/upload' },
    { name: 'Settings', icon: SettingsIcon, href: '/settings', active: location.pathname === '/settings' },
  ];

  return (
    <div className="h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0 md:w-20'} border-r bg-white dark:bg-slate-900 transition-all duration-300 overflow-hidden flex flex-col fixed md:relative h-full z-20`}>
        <div className="p-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Doc Intel
            </span>
          </div>
        </div>

        <nav className="flex-1 px-4">
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link to={item.href}>
                  <Button
                    variant={item.active ? 'secondary' : 'ghost'}
                    onClick={() => {
                      // In a real app, this would change the active state via state/URL
                      // For now we just let the Link handle the navigation
                      if (window.innerWidth < 768) setSidebarOpen(false);
                    }}
                    className={`w-full justify-start ${item.active
                      ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 dark:text-blue-400'
                      : ''
                      }`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Button>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t">
          <Card className="bg-gradient-to-br from-blue-500 to-purple-600 border-none text-white">
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-2">Upgrade to Pro</p>
              <p className="text-xs text-blue-100 mb-3">
                Unlock unlimited documents and advanced AI features
              </p>
              <Button size="sm" variant="secondary" className="w-full">
                Upgrade Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="border-b bg-white dark:bg-slate-900 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  placeholder="Search documents..."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              <Avatar>
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  <User className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
              <p className="text-slate-600 dark:text-slate-400">
                Here's what's happening with your documents today
              </p>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Card className="border-none shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <FileText className="w-8 h-8 opacity-80" />
                      <Badge variant="secondary" className="bg-white/20 text-white">
                        +12%
                      </Badge>
                    </div>
                    <p className="text-3xl font-bold mb-1">147</p>
                    <p className="text-sm text-blue-100">Total Documents</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Card className="border-none shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Brain className="w-8 h-8 opacity-80" />
                      <Badge variant="secondary" className="bg-white/20 text-white">
                        +28%
                      </Badge>
                    </div>
                    <p className="text-3xl font-bold mb-1">523</p>
                    <p className="text-sm text-purple-100">AI Insights</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <Card className="border-none shadow-lg bg-gradient-to-br from-cyan-500 to-cyan-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <TrendingUp className="w-8 h-8 opacity-80" />
                      <Badge variant="secondary" className="bg-white/20 text-white">
                        +18%
                      </Badge>
                    </div>
                    <p className="text-3xl font-bold mb-1">89%</p>
                    <p className="text-sm text-cyan-100">Accuracy Rate</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <Card className="border-none shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Clock className="w-8 h-8 opacity-80" />
                      <Badge variant="secondary" className="bg-white/20 text-white">
                        -32%
                      </Badge>
                    </div>
                    <p className="text-3xl font-bold mb-1">2.4s</p>
                    <p className="text-sm text-green-100">Avg. Processing</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Document Analysis Trends</CardTitle>
                    <CardDescription>
                      Monthly documents and insights generated
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
                        <XAxis dataKey="month" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: 'none',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                          }}
                        />
                        <Legend />
                        <Bar dataKey="documents" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="insights" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Document Categories</CardTitle>
                    <CardDescription>
                      Distribution by document type
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Insights Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="mb-8"
            >
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>AI Insights Activity</CardTitle>
                  <CardDescription>
                    Real-time insight generation throughout the day
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={insightsData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
                      <XAxis dataKey="time" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.95)',
                          border: 'none',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Documents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 }}
            >
              <Card className="border-none shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Documents</CardTitle>
                    <CardDescription>
                      Your recently analyzed documents
                    </CardDescription>
                  </div>
                  <Link to="/upload">
                    <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload New
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockDocuments.map((doc) => (
                      <Link key={doc.id} to={`/document/${doc.id}`}>
                        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
                            <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{doc.name}</p>
                            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                              <span>{doc.uploadedAt}</span>
                              <span>•</span>
                              <span>{doc.type}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              {doc.status}
                            </Badge>
                            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}