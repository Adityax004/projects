import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import { useForm } from 'react-hook-form';

const Activity = () => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [activity, setActivity] = useState({});
    const { register, handleSubmit, reset } = useForm();
    
    useEffect(() => {
        const fetch = async () => {
            const { data } = await api.get(`/activity?date=${date}`);
            setActivity(data || {});
            reset(data || {}); 
        };
        fetch();
    }, [date, reset]);

    const onSave = async (data) => {
        await api.post('/activity', { ...data, date });
        alert('Saved!');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold">Daily Activity</h1>
            
            <div className="flex items-center gap-4">
                <label>Select Date:</label>
                <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    className="p-2 bg-secondary rounded border border-border" 
                />
            </div>

            <form onSubmit={handleSubmit(onSave)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Steps Taken</label>
                    <input type="number" {...register('steps')} className="w-full p-3 rounded-lg bg-card border border-border" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Water (Liters)</label>
                    <input type="number" step="0.1" {...register('waterLiters')} className="w-full p-3 rounded-lg bg-card border border-border" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Calories Consumed</label>
                    <input type="number" {...register('caloriesConsumed')} className="w-full p-3 rounded-lg bg-card border border-border" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Calories Burned</label>
                    <input type="number" {...register('caloriesBurned')} className="w-full p-3 rounded-lg bg-card border border-border" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Sleep (Hours)</label>
                    <input type="number" step="0.1" {...register('sleepHours')} className="w-full p-3 rounded-lg bg-card border border-border" />
                </div>

                <div className="col-span-full">
                    <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:opacity-90">
                        Save Activity
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Activity;
