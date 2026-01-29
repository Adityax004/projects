import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';

const Register = () => {
    const { register: registerUser } = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [serverError, setServerError] = useState('');

    const onSubmit = async (data) => {
        try {
            setServerError('');
            await registerUser(data.name, data.email, data.password);
            // navigate('/dashboard'); // Ideally show check email page
             alert("Account created! Please check your email to verify.");
             navigate('/login');
        } catch (error) {
            setServerError(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md bg-card p-8 rounded-xl shadow-lg border border-border">
                <h2 className="text-3xl font-bold text-center text-primary mb-2">Create Account</h2>
                <p className="text-center text-muted-foreground mb-8">Start your transformation today</p>

                {serverError && (
                    <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-lg mb-4">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input 
                            {...register('name', { required: 'Name is required' })}
                            type="text" 
                            className="w-full p-2 rounded-lg bg-secondary border border-border focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="John Doe"
                        />
                        {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input 
                            {...register('email', { required: 'Email is required' })}
                            type="email" 
                            className="w-full p-2 rounded-lg bg-secondary border border-border focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="you@example.com"
                        />
                        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input 
                            {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
                            type="password"
                            className="w-full p-2 rounded-lg bg-secondary border border-border focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="••••••••"
                        />
                         {errors.password && <p className="text-destructive text-xs mt-1">{errors.password.message}</p>}
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-primary text-primary-foreground font-bold py-2 rounded-lg hover:opacity-90 transition-opacity"
                    >
                        Sign Up
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-muted-foreground">
                    Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
