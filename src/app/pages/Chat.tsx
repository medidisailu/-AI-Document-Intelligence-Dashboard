import { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  ArrowLeft,
  Send,
  Sparkles,
  FileText,
  Loader2,
  Lightbulb,
  TrendingUp,
  PieChart as PieChartIcon,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useTheme } from 'next-themes';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

const suggestedQuestions = [
  'What are the key highlights from this document?',
  'Summarize the financial performance',
  'What are the main concerns or risks?',
  'Compare Q3 and Q4 performance',
];

const mockResponses: Record<string, string> = {
  default: "Based on the Q4 Financial Report, I can see that the company performed exceptionally well this quarter. Revenue increased by 28% to $2.4M, exceeding projections by 12%. The company also achieved its 6th consecutive quarter of positive cash flow.",
  highlight: "The key highlights are: 1) 28% revenue growth quarter-over-quarter, 2) Customer acquisition cost decreased by 15%, 3) Product Line A showed 45% sales increase, 4) 6th consecutive quarter of positive cash flow, and 5) Operating expenses remained stable at 32% of total revenue.",
  financial: "Financial performance was strong across all metrics. Total revenue reached $2.4M (up 28%), net profit was $847K, and the profit margin improved to 34.5%. The company also maintained a healthy cash position with operating cash flow of $1.2M for the quarter.",
  concerns: "The main areas of concern identified are: 1) Increasing competition in the market, 2) Rising operational costs in certain regions, 3) Dependency on Product Line A for growth, and 4) Need for geographic diversification to reduce market concentration risk.",
  compare: "Comparing Q3 to Q4: Revenue increased from $1.9M to $2.4M (+28%), customer acquisition improved from 980 to 1,247 new customers (+27%), and profit margin expanded from 31% to 34.5%. Q4 significantly outperformed Q3 across all key metrics.",
};

export function Chat() {
  const { id } = useParams();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI assistant. I've analyzed the Q4 Financial Report. Feel free to ask me any questions about the document, and I'll provide detailed insights based on the content.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate response based on question content
    let response = mockResponses.default;
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes('highlight') || lowerInput.includes('key')) {
      response = mockResponses.highlight;
    } else if (lowerInput.includes('financial') || lowerInput.includes('performance')) {
      response = mockResponses.financial;
    } else if (lowerInput.includes('concern') || lowerInput.includes('risk')) {
      response = mockResponses.concerns;
    } else if (lowerInput.includes('compare') || lowerInput.includes('q3')) {
      response = mockResponses.compare;
    }

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b bg-white/50 dark:bg-slate-900/50 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to={`/document/${id}`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Document
                </Button>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-700"></div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold">AI Chat Assistant</h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Q4 Financial Report.pdf
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="rounded-full"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                AI Active
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 overflow-hidden">
        <div className="container mx-auto px-4 h-full max-w-4xl">
          <div className="flex flex-col h-full py-6">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto mb-6 space-y-6">
              <AnimatePresence initial={false}>
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                  >
                    {message.role === 'assistant' && (
                      <Avatar className="w-10 h-10 flex-shrink-0">
                        <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600">
                          <Sparkles className="w-5 h-5 text-white" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={`max-w-[70%] ${message.role === 'user' ? 'order-first' : ''
                        }`}
                    >
                      <Card
                        className={`border-none shadow-lg ${message.role === 'user'
                            ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white'
                            : 'bg-white dark:bg-slate-800'
                          }`}
                      >
                        <CardContent className="p-4">
                          <p className="text-sm leading-relaxed whitespace-pre-line">
                            {message.content}
                          </p>
                        </CardContent>
                      </Card>
                      <p
                        className={`text-xs text-slate-500 dark:text-slate-400 mt-2 ${message.role === 'user' ? 'text-right' : 'text-left'
                          }`}
                      >
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                    {message.role === 'user' && (
                      <Avatar className="w-10 h-10 flex-shrink-0">
                        <AvatarFallback className="bg-slate-200 dark:bg-slate-700">
                          <span className="text-sm font-semibold">You</span>
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4"
                >
                  <Avatar className="w-10 h-10 flex-shrink-0">
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600">
                      <Sparkles className="w-5 h-5 text-white" />
                    </AvatarFallback>
                  </Avatar>
                  <Card className="border-none shadow-lg bg-white dark:bg-slate-800">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          AI is thinking...
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions (shown at start) */}
            {messages.length <= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mb-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  <p className="text-sm font-medium">Suggested Questions</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suggestedQuestions.map((question, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                      onClick={() => handleSuggestedQuestion(question)}
                      className="p-3 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors text-left text-sm group"
                    >
                      <span className="text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                        {question}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Input Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-none shadow-2xl bg-white dark:bg-slate-800">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Input
                      placeholder="Ask a question about the document..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      className="flex-1 border-none bg-slate-50 dark:bg-slate-900"
                      disabled={isTyping}
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || isTyping}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isTyping ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                    AI can make mistakes. Check important information.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
