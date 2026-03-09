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
    Shield,
    CreditCard,
    Palette,
    BellRing,
    Languages,
    LogOut,
    ChevronRight,
    Sparkles,
    Zap,
    Check
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { useTheme } from 'next-themes';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

export function Settings() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { theme, setTheme } = useTheme();
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', active: false },
        { name: 'Documents', icon: FileText, href: '/documents', active: false },
        { name: 'AI Chat', icon: MessageSquare, href: '/chat/1', active: false },
        { name: 'Upload', icon: Upload, href: '/upload', active: false },
        { name: 'Settings', icon: SettingsIcon, href: '/settings', active: location.pathname === '/settings' },
    ];

    const handleSave = () => {
        toast.success("Settings saved successfully!");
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
                    <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </Button>
                </div>
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <header className="border-b bg-white dark:bg-slate-900 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="md:hidden"
                            >
                                <Menu className="w-5 h-5" />
                            </Button>
                            <h1 className="text-xl font-semibold">Settings</h1>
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

                <main className="flex-1 overflow-y-auto p-6 lg:p-10">
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold mb-2">Account Settings</h2>
                            <p className="text-slate-500 dark:text-slate-400">Manage your account preferences and system settings</p>
                        </div>

                        <div className="grid gap-8">
                            {/* Profile Section */}
                            <section>
                                <div className="flex items-center gap-2 mb-4 text-blue-600 dark:text-blue-400">
                                    <User className="w-5 h-5" />
                                    <h3 className="font-semibold text-lg">Personal Information</h3>
                                </div>
                                <Card>
                                    <CardContent className="pt-6 grid gap-6">
                                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                            <Avatar className="w-20 h-20 border-4 border-slate-100 dark:border-slate-800">
                                                <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold">JD</AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 space-y-2">
                                                <h4 className="font-medium">Profile Picture</h4>
                                                <p className="text-sm text-slate-500">JPG, GIF or PNG. Max size of 800K</p>
                                                <div className="flex gap-2">
                                                    <Button size="sm" variant="outline">Upload New</Button>
                                                    <Button size="sm" variant="ghost" className="text-red-500">Remove</Button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="firstName">First Name</Label>
                                                <Input id="firstName" defaultValue="John" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="lastName">Last Name</Label>
                                                <Input id="lastName" defaultValue="Doe" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email Address</Label>
                                                <Input id="email" type="email" defaultValue="john.doe@example.com" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="role">Role</Label>
                                                <Input id="role" defaultValue="Financial Analyst" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </section>

                            {/* Preferences Section */}
                            <section>
                                <div className="flex items-center gap-2 mb-4 text-purple-600 dark:text-purple-400">
                                    <Palette className="w-5 h-5" />
                                    <h3 className="font-semibold text-lg">System Preferences</h3>
                                </div>
                                <Card>
                                    <CardContent className="pt-6 space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-0.5">
                                                <Label>Dark Mode</Label>
                                                <p className="text-sm text-slate-500">Toggle the application's appearance</p>
                                            </div>
                                            <Switch checked={theme === 'dark'} onCheckedChange={(val) => setTheme(val ? 'dark' : 'light')} />
                                        </div>
                                        <Separator />
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-0.5">
                                                <Label>Real-time Analysis</Label>
                                                <p className="text-sm text-slate-500">Start AI analysis immediately after upload</p>
                                            </div>
                                            <Switch defaultChecked />
                                        </div>
                                        <Separator />
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-0.5">
                                                <Label>Email Notifications</Label>
                                                <p className="text-sm text-slate-500">Get alerts when processing is complete</p>
                                            </div>
                                            <Switch defaultChecked />
                                        </div>
                                    </CardContent>
                                </Card>
                            </section>

                            {/* Subscription Section */}
                            <section>
                                <div className="flex items-center gap-2 mb-4 text-cyan-600 dark:text-cyan-400">
                                    <CreditCard className="w-5 h-5" />
                                    <h3 className="font-semibold text-lg">Subscription Plan</h3>
                                </div>
                                <Card className="border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20">
                                    <CardContent className="pt-6">
                                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h4 className="font-bold text-xl">Pro Analytics Plan</h4>
                                                    <Badge className="bg-blue-600">Active</Badge>
                                                </div>
                                                <p className="text-slate-600 dark:text-slate-400 mb-4">You have access to unlimited documents and advanced AI features.</p>
                                                <div className="flex gap-4 text-sm text-slate-500 mb-6">
                                                    <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Unlimited files</span>
                                                    <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> 8K Token AI</span>
                                                    <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Premium Support</span>
                                                </div>
                                            </div>
                                            <div className="text-right w-full md:w-auto">
                                                <p className="text-3xl font-bold mb-1">$29/mo</p>
                                                <p className="text-sm text-slate-500 mb-4">Next billing: Jan 15, 2026</p>
                                                <Button variant="outline" className="w-full md:w-auto border-blue-600 text-blue-600 hover:bg-blue-50">Manage Plan</Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </section>

                            {/* Save Button */}
                            <div className="flex justify-end pt-4 pb-10">
                                <Button onClick={handleSave} size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-10 shadow-lg shadow-blue-500/20">
                                    Save All Changes
                                </Button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
