import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [serverError, setServerError] = useState('');

    const onSubmit = async (data) => {
        try {
            setServerError('');
            await login(data.email, data.password);
            navigate('/dashboard');
        } catch (error) {
            setServerError(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md bg-card p-8 rounded-xl shadow-lg border border-border">
                <h2 className="text-3xl font-bold text-center text-primary mb-2">Welcome Back</h2>
                <p className="text-center text-muted-foreground mb-8">Sign in to continue your fitness journey</p>

                {serverError && (
                    <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-lg mb-4">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                        <Link to="/forgot-password" class="text-xs text-primary float-right mb-1 hover:underline">Forgot password?</Link>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input 
                            {...register('password', { required: 'Password is required' })}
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
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-muted-foreground">
                    Don't have an account? <Link to="/register" className="text-primary hover:underline">Sign up</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
