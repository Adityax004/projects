import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { Users, Dumbbell, UserPlus, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({});
    const [users, setUsers] = useState([]);
    const [logs, setLogs] = useState([]);
    const [activeTab, setActiveTab] = useState('overview'); // overview, users, logs

    useEffect(() => {
        const fetchAll = async () => {
            const statsRes = await api.get('/admin/dashboard');
            setStats(statsRes.data);
            const usersRes = await api.get('/admin/users');
            setUsers(usersRes.data);
            const logsRes = await api.get('/admin/logs');
            setLogs(logsRes.data);
        };
        fetchAll();
    }, []);

    const deleteUser = async (id) => {
        if(confirm('Delete user? This cannot be undone.')) {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(u => u._id !== id));
        }
    }

    const toggleRole = async (user) => {
        const newRole = user.role === 'admin' ? 'user' : 'admin';
        await api.put(`/admin/users/${user._id}/role`, { role: newRole });
        setUsers(users.map(u => u._id === user._id ? { ...u, role: newRole } : u));
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Admin Panel</h1>
                <div className="flex bg-secondary rounded-lg p-1">
                    {['overview', 'users', 'logs'].map(tab => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-1.5 rounded-md capitalize ${activeTab === tab ? 'bg-card shadow text-primary' : 'text-muted-foreground'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {activeTab === 'overview' && (
                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
                        <div className="p-3 bg-blue-500/20 text-blue-500 rounded-full"><Users /></div>
                        <div><p className="text-muted-foreground">Total Users</p><p className="text-2xl font-bold">{stats.totalUsers}</p></div>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
                        <div className="p-3 bg-green-500/20 text-green-500 rounded-full"><Dumbbell /></div>
                        <div><p className="text-muted-foreground">Total Workouts</p><p className="text-2xl font-bold">{stats.totalWorkouts}</p></div>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
                        <div className="p-3 bg-purple-500/20 text-purple-500 rounded-full"><UserPlus /></div>
                        <div><p className="text-muted-foreground">New Users (7d)</p><p className="text-2xl font-bold">{stats.newUsers}</p></div>
                    </div>
                </div>
            )}

            {activeTab === 'users' && (
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-secondary/50">
                            <tr>
                                <th className="p-4">Name</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u._id} className="border-t border-border">
                                    <td className="p-4">{u.name}</td>
                                    <td className="p-4">{u.email}</td>
                                    <td className="p-4">
                                        <span onClick={() => toggleRole(u)} className={`cursor-pointer px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'bg-orange-500/20 text-orange-500' : 'bg-secondary text-muted-foreground'}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button onClick={() => deleteUser(u._id)} className="text-destructive hover:underline text-sm">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'logs' && (
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-secondary/50">
                            <tr>
                                <th className="p-3">Action</th>
                                <th className="p-3">User</th>
                                <th className="p-3">Details</th>
                                <th className="p-3">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log._id} className="border-t border-border">
                                    <td className="p-3 font-medium">{log.action}</td>
                                    <td className="p-3">{log.userId?.email || 'N/A'}</td>
                                    <td className="p-3 text-muted-foreground">{log.details}</td>
                                    <td className="p-3">{new Date(log.timestamp).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
