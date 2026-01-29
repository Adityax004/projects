import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';
import { format } from 'date-fns';
import { Flame, Activity as ActivityIcon, Droplets, Moon, Trophy } from 'lucide-react';

const StatCard = ({ title, value, unit, icon: Icon, colorClass }) => (
    <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4 shadow-sm">
        <div className={`p-3 rounded-full ${colorClass}`}>
            <Icon size={24} />
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value} <span className="text-xs text-muted-foreground font-normal">{unit}</span></p>
        </div>
    </div>
);

const Dashboard = () => {
    const { user } = useAuth();
    const [todayActivity, setTodayActivity] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchToday = async () => {
            try {
                const date = new Date().toISOString().split('T')[0];
                const { data } = await api.get(`/activity?date=${date}`);
                setTodayActivity(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchToday();
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold">Hello, {user?.name.split(' ')[0]} 👋</h1>
                    <p className="text-muted-foreground">Here's your daily activity summary.</p>
                </div>
                <div className="bg-primary/10 px-4 py-2 rounded-lg flex items-center gap-2 text-primary font-bold">
                    <Trophy size={20} />
                    <span>Streak: {user?.currentStreak || 0} Days</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                    title="Calories Burned" 
                    value={todayActivity?.caloriesBurned || 0} 
                    unit="kcal" 
                    icon={Flame} 
                    colorClass="bg-orange-500/20 text-orange-500" 
                />
                <StatCard 
                    title="Steps" 
                    value={todayActivity?.steps || 0} 
                    unit="steps" 
                    icon={ActivityIcon} 
                    colorClass="bg-blue-500/20 text-blue-500" 
                />
                <StatCard 
                    title="Water" 
                    value={todayActivity?.waterLiters || 0} 
                    unit="L" 
                    icon={Droplets} 
                    colorClass="bg-cyan-500/20 text-cyan-500" 
                />
                <StatCard 
                    title="Sleep" 
                    value={todayActivity?.sleepHours || 0} 
                    unit="hrs" 
                    icon={Moon} 
                    colorClass="bg-indigo-500/20 text-indigo-500" 
                />
            </div>
            
             {/* BMI Quick View */}
             {user?.heightCm && user?.weightKg && (
                <div className="bg-card border border-border p-6 rounded-xl">
                    <h3 className="font-bold mb-2">My Condition</h3>
                    <div className="flex gap-8">
                         <div>
                            <p className="text-sm text-muted-foreground">BMI</p>
                            <p className="text-2xl font-bold">{(user.weightKg / ((user.heightCm/100) ** 2)).toFixed(1)}</p>
                         </div>
                         <div>
                            <p className="text-sm text-muted-foreground">Status</p>
                            <p className="text-2xl font-bold text-primary">
                                {(user.weightKg / ((user.heightCm/100) ** 2)) < 18.5 ? 'Underweight' :
                                (user.weightKg / ((user.heightCm/100) ** 2)) < 25 ? 'Normal' :
                                'Overweight'}
                            </p>
                         </div>
                    </div>
                </div>
             )}
        </div>
    );
};

export default Dashboard;
