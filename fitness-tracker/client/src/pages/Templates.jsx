import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom';

const Templates = () => {
    const [templates, setTemplates] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/workouts/templates').then(res => setTemplates(res.data));
    }, []);

    const useTemplate = async (template) => {
        // Create Workout
        const { data: workout } = await api.post('/workouts', {
            title: `[Template] ${template.title}`,
            type: template.type,
            notes: template.notes,
            durationMinutes: 60 // default
        });

        // Create Logs
        for (const ex of template.exercises) {
            await api.post('/exercise-logs', {
                workoutId: workout._id,
                exerciseName: ex.name,
                sets: ex.sets,
                reps: ex.reps,
                weight: 0 // Default weight
            });
        }

        navigate(`/workouts/${workout._id}`);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Workout Templates</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((t, i) => (
                    <div key={i} className="bg-card border border-border p-6 rounded-xl flex flex-col justify-between">
                        <div>
                            <h3 className="text-xl font-bold mb-2">{t.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{t.notes}</p>
                            <ul className="text-sm space-y-1 mb-6">
                                {t.exercises.map((ex, j) => (
                                    <li key={j} className="flex justify-between border-b border-border py-1">
                                        <span>{ex.name}</span>
                                        <span className="text-muted-foreground">{ex.sets} x {ex.reps}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <button onClick={() => useTemplate(t)} className="w-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors py-2 rounded-lg font-medium">
                            Use Template
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Templates;
