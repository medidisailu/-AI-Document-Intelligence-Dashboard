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
    Brain,
    Moon,
    Sun,
    Menu,
    ChevronRight,
    CheckCircle2,
    Filter,
    MoreVertical,
    Download,
    Trash2,
    Eye
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { useTheme } from 'next-themes';
import { Badge } from '../components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { toast } from 'sonner';

const mockDocuments = [
    { id: '1', name: 'Q4 Financial Report.pdf', uploadedAt: 'Oct 15, 2024', status: 'analyzed', type: 'PDF', size: '2.4 MB' },
    { id: '2', name: 'Sales Data 2024.xlsx', uploadedAt: 'Nov 12, 2024', status: 'analyzed', type: 'Excel', size: '1.2 MB' },
    { id: '3', name: 'Product Images.jpg', uploadedAt: 'Dec 05, 2024', status: 'analyzed', type: 'Image', size: '4.8 MB' },
    { id: '4', name: 'Market Research.pdf', uploadedAt: 'Dec 10, 2024', status: 'analyzed', type: 'PDF', size: '3.1 MB' },
    { id: '5', name: 'Annual Strategy.pdf', uploadedAt: 'Dec 15, 2024', status: 'analyzed', type: 'PDF', size: '1.8 MB' },
    { id: '6', name: 'User Feedback.xlsx', uploadedAt: 'Dec 20, 2024', status: 'processing', type: 'Excel', size: '0.9 MB' },
];

export function Documents() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { theme, setTheme } = useTheme();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');

    const navigation = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', active: location.pathname === '/dashboard' },
        { name: 'Documents', icon: FileText, href: '/documents', active: location.pathname === '/documents' },
        { name: 'AI Chat', icon: MessageSquare, href: '/chat/1', active: location.pathname.startsWith('/chat') },
        { name: 'Upload', icon: Upload, href: '/upload', active: location.pathname === '/upload' },
        { name: 'Settings', icon: SettingsIcon, href: '/settings', active: location.pathname === '/settings' },
    ];

    const filteredDocuments = mockDocuments.filter(doc =>
        doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (name: string) => {
        toast.error(`Deleted ${name}`);
    };

    return (
        <div className="h-screen flex bg-slate-50 dark:bg-slate-950">
            {/* Sidebar - Same as Dashboard */}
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
                            <Button size="sm" variant="secondary" className="w-full">
                                Upgrade Now
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </aside>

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
                                    placeholder="Search all documents..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10"
                                />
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
                            <Avatar>
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                    <User className="w-5 h-5" />
                                </AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center justify-between mb-8"
                        >
                            <div>
                                <h1 className="text-3xl font-bold mb-2">My Documents</h1>
                                <p className="text-slate-600 dark:text-slate-400">Manage and explore your uploaded files</p>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="outline">
                                    <Filter className="w-4 h-4 mr-2" />
                                    Filter
                                </Button>
                                <Link to="/upload">
                                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                        <Upload className="w-4 h-4 mr-2" />
                                        Upload New
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>

                        <Card className="border-none shadow-lg">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b text-left text-sm text-slate-500 dark:text-slate-400">
                                                <th className="px-6 py-4 font-medium">Name</th>
                                                <th className="px-6 py-4 font-medium">Type</th>
                                                <th className="px-6 py-4 font-medium">Size</th>
                                                <th className="px-6 py-4 font-medium">Uploaded</th>
                                                <th className="px-6 py-4 font-medium">Status</th>
                                                <th className="px-6 py-4 font-medium"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {filteredDocuments.map((doc) => (
                                                <tr key={doc.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                                            </div>
                                                            <span className="font-medium">{doc.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm">{doc.type}</td>
                                                    <td className="px-6 py-4 text-sm">{doc.size}</td>
                                                    <td className="px-6 py-4 text-sm text-slate-500">{doc.uploadedAt}</td>
                                                    <td className="px-6 py-4 text-sm">
                                                        <Badge className={doc.status === 'analyzed' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-yellow-100 text-yellow-700"}>
                                                            {doc.status === 'analyzed' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                                            {doc.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon">
                                                                    <MoreVertical className="w-4 h-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end" className="w-40">
                                                                <DropdownMenuItem asChild>
                                                                    <Link to={`/document/${doc.id}`} className="flex items-center">
                                                                        <Eye className="w-4 h-4 mr-2" /> View
                                                                    </Link>
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => toast.success("Download started")}>
                                                                    <Download className="w-4 h-4 mr-2" /> Download
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    className="text-red-600 focus:text-red-600"
                                                                    onClick={() => handleDelete(doc.name)}
                                                                >
                                                                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </main>
            </div>
        </div>
    );
}
