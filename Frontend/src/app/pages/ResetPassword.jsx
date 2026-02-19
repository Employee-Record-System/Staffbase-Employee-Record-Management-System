import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { ArrowLeft, Lock, CheckCircle } from 'lucide-react';
import { resetPassword } from '../../api/auth';
import { toast } from 'sonner';

export const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();

    const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.newPassword !== form.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setIsLoading(true);
        try {
            await resetPassword({ token, newPassword: form.newPassword });
            toast.success("Password reset successful!");
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to reset password");
        } finally {
            setIsLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <Card className="w-full max-w-md text-center p-6">
                    <h2 className="text-xl font-bold text-red-600">Invalid Link</h2>
                    <p>No reset token found.</p>
                    <Link to="/forgot-password"><Button className="mt-4">Request New Link</Button></Link>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-gray-100 dark:bg-gray-900">
            <Card className="w-full max-w-md backdrop-blur-xl bg-white/95 dark:bg-gray-800/95 border-white/20 shadow-2xl relative z-10">
                <CardHeader className="space-y-1 text-center">
                    <div className="flex items-center justify-center mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center shadow-lg shadow-teal-500/50">
                            <Lock className="w-9 h-9 text-white" />
                        </div>
                    </div>
                    <CardTitle className="text-3xl">Reset Password</CardTitle>
                    <CardDescription className="text-base">Enter your new password below.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="pass">New Password</Label>
                            <Input
                                id="pass"
                                type="password"
                                value={form.newPassword}
                                onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
                                required
                                className="h-12 text-base"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="conf">Confirm Password</Label>
                            <Input
                                id="conf"
                                type="password"
                                value={form.confirmPassword}
                                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                                required
                                className="h-12 text-base"
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 text-base bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-lg shadow-teal-500/30"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Resetting...' : 'Set New Password'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};


