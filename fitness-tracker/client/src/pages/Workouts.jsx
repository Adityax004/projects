import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api/axiosInstance';
import { Plus, Trash2, Calendar, Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

const Workouts = () => {
    const [workouts, setWorkouts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const { register, handleSubmit, reset } = useForm();
    
    // Fetch Workouts
    const fetchWorkouts = async () => {
        const { data } = await api.get('/workouts');
        setWorkouts(data);
    };

    useEffect(() => { fetchWorkouts(); }, []);

    const onCreate = async (data) => {
        await api.post('/workouts', data);
        reset();
        setShowModal(false);
        fetchWorkouts();
    };

    const onDelete = async (id, e) => {
        e.preventDefault(); // Prevent link click
        if(confirm('Are you sure?')) {
            await api.delete(`/workouts/${id}`);
            fetchWorkouts();
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">My Workouts</h1>
                <div className="flex gap-2">
                    <Link to="/templates" className="px-4 py-2 bg-secondary rounded-lg font-medium hover:bg-secondary/80">Templates</Link>
                    <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-bold flex items-center gap-2">
                        <Plus size={20} /> Log Workout
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {workouts.map(w => (
                    <Link to={`/workouts/${w._id}`} key={w._id} className="block group">
                        <div className="bg-card border border-border p-5 rounded-xl transition-all hover:border-primary/50 relative">
                             <button 
                                onClick={(e) => onDelete(w._id, e)}
                                className="absolute top-4 right-4 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                             >
                                <Trash2 size={18} />
                             </button>
                             <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                                    <Dumbbell size={20} />
                                </div>
                                <h3 className="font-bold text-lg">{w.title}</h3>
                             </div>
                             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(w.date).toLocaleDateString()}</span>
                                <span className="uppercase text-xs bg-secondary px-2 py-1 rounded">{w.type}</span>
                             </div>
                        </div>
                    </Link>
                ))}
                {workouts.length === 0 && <div className="text-muted-foreground col-span-full text-center py-10">No workouts logged yet. Start today!</div>}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-card w-full max-w-md p-6 rounded-xl border border-border">
                        <h2 className="text-xl font-bold mb-4">Log New Workout</h2>
                        <form onSubmit={handleSubmit(onCreate)} className="space-y-4">
                            <input {...register('title', {required: true})} placeholder="Workout Title (e.g. Morning Run)" className="w-full p-2 rounded bg-secondary border border-border" />
                            <select {...register('type')} className="w-full p-2 rounded bg-secondary border border-border">
                                <option value="strength">Strength</option>
                                <option value="cardio">Cardio</option>
                                <option value="hiit">HIIT</option>
                                <option value="yoga">Yoga</option>
                            </select>
                            <div className="grid grid-cols-2 gap-2">
                                <input type="number" {...register('durationMinutes')} placeholder="Duration (min)" className="w-full p-2 rounded bg-secondary border border-border" />
                                <input type="number" {...register('caloriesBurned')} placeholder="Calories" className="w-full p-2 rounded bg-secondary border border-border" />
                            </div>
                            <input type="date" {...register('date')} defaultValue={new Date().toISOString().split('T')[0]} className="w-full p-2 rounded bg-secondary border border-border" />
                            
                            <div className="flex gap-2">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 bg-secondary rounded-lg">Cancel</button>
                                <button type="submit" className="flex-1 py-2 bg-primary text-primary-foreground font-bold rounded-lg">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Workouts;
