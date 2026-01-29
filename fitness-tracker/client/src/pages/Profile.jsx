import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';

const Profile = () => {
    const { user, setUser } = useAuth();
    const { register, handleSubmit, reset } = useForm();

    useEffect(() => {
        if (user) {
            reset({
                heightCm: user.heightCm,
                weightKg: user.weightKg,
                goal: user.goal
            });
        }
    }, [user, reset]);

    const onUpdate = async (data) => {
        try {
           const { data: updatedUser } = await api.put('/users/profile', data);
           setUser({ ...user, ...updatedUser });
           alert('Profile Updated');
        } catch (e) {
            alert('Failed to update');
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Profile Settings</h1>
            
            <div className="bg-card border border-border p-8 rounded-xl">
                <div className="flex items-center gap-4 mb-8">
                    <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center text-primary text-2xl font-bold">
                        {user?.name.charAt(0)}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">{user?.name}</h2>
                        <p className="text-muted-foreground">{user?.email}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onUpdate)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Height (cm)</label>
                            <input {...register('heightCm')} type="number" className="w-full p-2 bg-secondary rounded border border-border" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Weight (kg)</label>
                            <input {...register('weightKg')} type="number" className="w-full p-2 bg-secondary rounded border border-border" />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-1">Goal</label>
                        <select {...register('goal')} className="w-full p-2 bg-secondary rounded border border-border">
                            <option value="none">Select Goal</option>
                            <option value="cut">Cut (Lose Weight)</option>
                            <option value="bulk">Bulk (Gain Muscle)</option>
                            <option value="maintain">Maintain</option>
                        </select>
                    </div>

                    <button className="w-full bg-primary text-primary-foreground font-bold py-2 rounded-lg">
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
