import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { useForm } from 'react-hook-form';
import { Plus, Trash } from 'lucide-react';

const WorkoutDetails = () => {
    const { id } = useParams();
    const [workout, setWorkout] = useState(null);
    const { register, handleSubmit, reset } = useForm();

    const fetchWorkout = async () => {
        try {
            const { data } = await api.get(`/workouts/${id}`);
            setWorkout(data);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => { fetchWorkout(); }, [id]);

    const addExercise = async (data) => {
        await api.post('/exercise-logs', { ...data, workoutId: id });
        reset();
        fetchWorkout();
    };

    if (!workout) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-card p-6 rounded-xl border border-border">
                <div className="flex justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">{workout.title}</h1>
                         <span className="text-muted-foreground">{new Date(workout.date).toDateString()} • {workout.type}</span>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{workout.caloriesBurned} kcal</p>
                        <p className="text-sm text-muted-foreground">{workout.durationMinutes} mins</p>
                    </div>
                </div>
            </div>

            {/* Exercises List */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Exercises</h2>
                {workout.exercises.map(ex => (
                    <div key={ex._id} className="bg-card p-4 rounded-lg border border-border flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-lg">{ex.exerciseName}</h3>
                            <p className="text-muted-foreground">{ex.sets} sets x {ex.reps} reps @ {ex.weight}kg</p>
                        </div>
                        {/* Could add delete button here for individual logs */}
                    </div>
                ))}
            </div>

            {/* Add Exercise Form */}
            <div className="bg-secondary/30 p-6 rounded-xl border border-border">
                <h3 className="font-bold mb-4">Add Exercise</h3>
                <form onSubmit={handleSubmit(addExercise)} className="flex gap-4 flex-wrap items-end">
                    <div className="flex-1 min-w-[200px]">
                        <label className="text-xs mb-1 block">Exercise Name</label>
                        <input {...register('exerciseName', {required: true})} className="w-full p-2 rounded bg-card border border-border" placeholder="Bench Press" />
                    </div>
                    <div className="w-20">
                        <label className="text-xs mb-1 block">Sets</label>
                        <input type="number" {...register('sets', {required: true})} className="w-full p-2 rounded bg-card border border-border" />
                    </div>
                    <div className="w-20">
                        <label className="text-xs mb-1 block">Reps</label>
                        <input type="number" {...register('reps', {required: true})} className="w-full p-2 rounded bg-card border border-border" />
                    </div>
                    <div className="w-24">
                        <label className="text-xs mb-1 block">Weight (kg)</label>
                        <input type="number" {...register('weight', {required: true})} className="w-full p-2 rounded bg-card border border-border" />
                    </div>
                    <button className="bg-primary text-primary-foreground p-2 rounded-lg h-[42px] px-4 font-bold">
                        <Plus size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default WorkoutDetails;
