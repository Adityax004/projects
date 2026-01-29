import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import api from '../api/axiosInstance';

const Progress = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const { data } = await api.get('/activity'); // Using the "get all" logic we added
            setData(data);
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Your Progress</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Calories Chart */}
                <div className="bg-card border border-border p-6 rounded-xl shadow-sm h-[400px]">
                    <h3 className="font-bold mb-4">Calories Burned</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="date" stroke="var(--muted-foreground)" />
                            <YAxis stroke="var(--muted-foreground)" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} />
                            <Area type="monotone" dataKey="caloriesBurned" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Steps Chart */}
                <div className="bg-card border border-border p-6 rounded-xl shadow-sm h-[400px]">
                    <h3 className="font-bold mb-4">Daily Steps</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="date" stroke="var(--muted-foreground)" />
                            <YAxis stroke="var(--muted-foreground)" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} />
                            <Bar dataKey="steps" fill="var(--color-blue-500, #3b82f6)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Progress;
