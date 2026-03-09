import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import {
  Brain,
  ArrowLeft,
  Download,
  Share2,
  FileText,
  Sparkles,
  TrendingUp,
  DollarSign,
  Users,
  Calendar,
  ZoomIn,
  ZoomOut,
  ChevronRight,
  MessageSquare,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';

const mockInsights = [
  {
    title: 'Revenue Growth',
    value: '+28%',
    description: 'Q4 revenue increased by 28% compared to Q3',
    icon: TrendingUp,
    color: 'text-green-500',
  },
  {
    title: 'Total Revenue',
    value: '$2.4M',
    description: 'Total revenue for the quarter',
    icon: DollarSign,
    color: 'text-blue-500',
  },
  {
    title: 'Active Customers',
    value: '1,247',
    description: 'New customers acquired this quarter',
    icon: Users,
    color: 'text-purple-500',
  },
  {
    title: 'Reporting Period',
    value: 'Q4 2024',
    description: 'October - December 2024',
    icon: Calendar,
    color: 'text-orange-500',
  },
];

const keyFindings = [
  'Revenue increased by 28% quarter-over-quarter, exceeding projections by 12%',
  'Customer acquisition cost decreased by 15% while conversion rate improved',
  'Product line A shows strongest growth with 45% increase in sales',
  'Operating expenses remained stable at 32% of total revenue',
  'Cash flow positive for the 6th consecutive quarter',
];

const sentimentData = [
  { category: 'Positive Highlights', score: 85, color: 'bg-green-500' },
  { category: 'Neutral Observations', score: 60, color: 'bg-blue-500' },
  { category: 'Areas of Concern', score: 25, color: 'bg-orange-500' },
];

export function DocumentViewer() {
  const { id } = useParams();
  const [zoom, setZoom] = useState(100);
  const { theme, setTheme } = useTheme();

  const handleDownload = () => {
    toast.info("Preparing your download...", {
      description: "Q4 Financial Report.pdf is being packaged."
    });
    setTimeout(() => {
      toast.success("Download started!");
    }, 1500);
  };

  const handleShare = () => {
    toast.info("Generating share link...", {
      description: "Please wait while we create a secure link."
    });
    setTimeout(() => {
      toast.success("Link copied to clipboard!");
    }, 1500);
  };

  return (
    <div className="h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Document Preview (Left Side) */}
      <div className="flex-1 flex flex-col border-r bg-white dark:bg-slate-900">
        {/* Header */}
        <header className="border-b px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="rounded-full mr-2"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-lg font-semibold">Q4 Financial Report.pdf</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Uploaded 2 hours ago • 2.4 MB
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setZoom(Math.max(50, zoom - 10))}
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium w-16 text-center">
                {zoom}%
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setZoom(Math.min(200, zoom + 10))}
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Document Preview */}
        <div className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-950 p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
          >
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl p-12 min-h-[1000px]">
              {/* Mock Document Content */}
              <div className="space-y-6">
                <div className="text-center border-b pb-6">
                  <h1 className="text-3xl font-bold mb-2">Q4 2024 Financial Report</h1>
                  <p className="text-slate-600 dark:text-slate-400">
                    October - December 2024
                  </p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Executive Summary</h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    The fourth quarter of 2024 demonstrated exceptional performance across all key
                    metrics. Revenue growth accelerated to 28% quarter-over-quarter, significantly
                    exceeding our initial projections of 16%. This growth was driven primarily by
                    strong demand in our core product lines and successful market expansion initiatives.
                  </p>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border-l-4 border-blue-500">
                    <p className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                      Key Highlight
                    </p>
                    <p className="text-blue-800 dark:text-blue-300">
                      Q4 marks our 6th consecutive quarter of positive cash flow, establishing
                      a strong foundation for continued growth in 2025.
                    </p>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Financial Overview</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Total Revenue</p>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        $2,456,789
                      </p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-400">Net Profit</p>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        $847,234
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Customer Metrics</h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    Customer acquisition continued to accelerate with 1,247 new customers onboarded
                    during the quarter. The cost per acquisition decreased by 15% while maintaining
                    high-quality customer profiles. Customer retention rate remained stable at 94%,
                    indicating strong product-market fit.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Looking Ahead</h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    As we enter 2025, we are well-positioned to capitalize on market opportunities
                    with a strong balance sheet and proven execution capabilities. Our strategic
                    initiatives for Q1 2025 focus on geographic expansion and product line
                    diversification.
                  </p>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* AI Insights Panel (Right Side) */}
      <div className="w-96 flex flex-col bg-white dark:bg-slate-900 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-semibold">AI Insights</h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            AI-powered analysis of your document
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="insights">Insights</TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="space-y-4 mt-4">
                <Card className="border-none bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2">AI Summary</h3>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          This Q4 financial report shows exceptional performance with 28% revenue
                          growth, totaling $2.4M. The company achieved its 6th consecutive
                          quarter of positive cash flow while reducing customer acquisition costs
                          by 15%.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div>
                  <h3 className="font-semibold mb-3">Key Metrics</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {mockInsights.map((insight, index) => (
                      <motion.div
                        key={insight.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Card className="border-none shadow-sm">
                          <CardContent className="p-4">
                            <insight.icon className={`w-5 h-5 ${insight.color} mb-2`} />
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                              {insight.title}
                            </p>
                            <p className="text-lg font-bold">{insight.value}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Sentiment Analysis</h3>
                  <div className="space-y-3">
                    {sentimentData.map((item, index) => (
                      <div key={item.category}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">{item.category}</span>
                          <span className="text-sm font-medium">{item.score}%</span>
                        </div>
                        <div className="bg-slate-200 dark:bg-slate-700 relative h-2 w-full overflow-hidden rounded-full">
                          <div
                            className={`h-full transition-all ${item.color}`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="insights" className="space-y-4 mt-4">
                <div>
                  <h3 className="font-semibold mb-3">Key Findings</h3>
                  <div className="space-y-3">
                    {keyFindings.map((finding, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                      >
                        <ChevronRight className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-700 dark:text-slate-300">
                          {finding}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <Card className="border-none bg-purple-50 dark:bg-purple-950/20">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1" />
                      <div>
                        <h4 className="font-semibold mb-2 text-purple-900 dark:text-purple-200">
                          AI Recommendation
                        </h4>
                        <p className="text-sm text-purple-800 dark:text-purple-300">
                          Focus on scaling Product Line A which shows the highest growth rate.
                          Consider reallocating resources from underperforming segments.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Link to={`/chat/${id}`}>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Ask Questions About This Document
                </Button>
              </Link>
              <Button
                variant="outline"
                className="w-full justify-start"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Insights as PDF
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share with Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}