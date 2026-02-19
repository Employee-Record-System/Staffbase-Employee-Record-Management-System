import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { toast } from 'sonner';
import { Users, ArrowRight, Shield, Sparkles, UserPlus } from 'lucide-react';

export const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('EMPLOYEE');
    const [isLoading, setIsLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            toast.error('Password too short', { description: 'Password must be at least 6 characters long.' });
            return;
        }

        const allowedDomains = ['@staffbase.com', '@admin.com'];
        const isValidDomain = allowedDomains.some(domain => email.toLowerCase().endsWith(domain));

        if (!isValidDomain) {
            toast.error('Invalid Domain', {
                description: 'Only @staffbase.com and @admin.com email addresses are allowed.',
            });
            return;
        }

        setIsLoading(true);
        try {
            const user = await register({ username, email, password, role });
            if (user?.role === 'admin') {
                navigate('/admin');
            } else if (user?.role === 'hr') {
                navigate('/hr-management');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
            { }
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY3NzE0MTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                }}
            />

            { }
            <div className="absolute inset-0 bg-gradient-to-br from-teal-900/95 via-blue-900/90 to-purple-900/95" />

            { }
            <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                { }
                <div className="hidden lg:block text-white space-y-8">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center shadow-lg shadow-teal-500/50">
                            <Users className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-3xl">
                            <span className="font-bold">Staff</span>
                            <span className="text-teal-400">Base</span>
                        </div>
                    </div>

                    <h1 className="text-5xl leading-tight mb-6">
                        Join the Future of
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
                            Workforce Management
                        </span>
                    </h1>

                    <p className="text-xl text-gray-300 mb-8">
                        Create your account to start managing employee records, documents, and
                        performance analytics seamlessly.
                    </p>
                </div>

                { }
                <div className="flex items-center justify-center">
                    <Card className="w-full max-w-md backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border-white/20 shadow-2xl">
                        <CardHeader className="space-y-1 text-center">
                            <div className="flex items-center justify-center mb-4 lg:hidden">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center shadow-lg shadow-teal-500/50">
                                    <UserPlus className="w-9 h-9 text-white" />
                                </div>
                            </div>
                            <CardTitle className="text-3xl">Create Account</CardTitle>
                            <CardDescription className="text-base">
                                Join the StaffBase ecosystem today
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="username">Username</Label>
                                    <Input
                                        id="username"
                                        type="text"
                                        placeholder="johndoe"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="example@staffbase.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="h-11"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="role">Assign Role</Label>
                                    <Select value={role} onValueChange={setRole}>
                                        <SelectTrigger className="h-11">
                                            <SelectValue placeholder="Select Role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="EMPLOYEE">Employee</SelectItem>
                                            <SelectItem value="MANAGER">Manager</SelectItem>
                                            <SelectItem value="HR">HR Specialist</SelectItem>
                                            <SelectItem value="ADMIN">System Admin</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="h-11"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            className="h-11"
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-12 text-base bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-lg shadow-teal-500/30 mt-2"
                                >
                                    {isLoading ? 'Creating Account...' : 'Create Account'}
                                    {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                                </Button>
                            </form>

                            <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                                <p>Already have an account?</p>
                                <Link to="/login" className="text-teal-600 font-semibold hover:underline mt-1 inline-block">
                                    Sign in instead
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};


