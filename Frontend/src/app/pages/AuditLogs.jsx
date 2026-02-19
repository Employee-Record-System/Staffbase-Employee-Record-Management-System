import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { getAllAuditLogs } from '../../api/audit';
import { Activity, User, Clock, Info } from 'lucide-react';
import { toast } from 'sonner';

export const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const res = await getAllAuditLogs();
                setLogs(res.data.data || []);
            } catch (err) {
                toast.error("Failed to load audit logs");
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    const getActionColor = (action) => {
        if (action.includes('CREATE') || action.includes('LOG')) return 'bg-blue-100 text-blue-700';
        if (action.includes('UPDATE')) return 'bg-yellow-100 text-yellow-700';
        if (action.includes('DELETE')) return 'bg-red-100 text-red-700';
        return 'bg-gray-100 text-gray-700';
    };

    if (loading) return <div className="p-12 text-center text-gray-500">Loading system logs...</div>;

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">System Audit Logs</h1>
                    <p className="text-sm text-gray-500">Track all administrative and user activities in the system</p>
                </div>
                <Activity className="w-8 h-8 text-teal-600 opacity-20" />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Activity className="w-5 h-5" />
                        Activity Timeline
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {logs.length === 0 ? (
                            <p className="text-center py-8 text-gray-400">No logs found</p>
                        ) : (
                            logs.map((log) => (
                                <div key={log.id} className="group relative pl-8 pb-6 border-l-2 border-gray-100 last:border-0 last:pb-0 hover:border-teal-200 transition-colors">
                                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-gray-200 group-hover:border-teal-400 transition-colors" />

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                                        <div className="flex items-center gap-3">
                                            <Badge className={`uppercase text-[10px] ${getActionColor(log.action)}`}>
                                                {log.action}
                                            </Badge>
                                            {log.entityName && (
                                                <span className="text-xs font-bold text-gray-400">
                                                    [{log.entityName}]
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <Clock className="w-3 h-3" />
                                            {new Date(log.timestamp).toLocaleString()}
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-100 dark:border-gray-800">
                                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                            {log.details}
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1 text-[11px] text-gray-500 font-medium">
                                                <User className="w-3 h-3" />
                                                Performed by: <span className="text-teal-600">{log.performedBy}</span>
                                            </div>
                                            {log.entityId && (
                                                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                                                    <Info className="w-3 h-3" />
                                                    ID: <span className="font-mono">{log.entityId}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};


