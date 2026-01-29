import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import api from '../api/axiosInstance';

const ForgotPassword = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const onSubmit = async (data) => {
        try {
            setMessage('');
            setError('');
            await api.post('/auth/forgot-password', { email: data.email });
            setMessage('If an account exists with that email, a reset link has been sent.');
        } catch (err) {
             setError(err.response?.data?.message || 'Request failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
             <div className="w-full max-w-md bg-card p-8 rounded-xl shadow-lg border border-border">
                <h2 className="text-2xl font-bold text-center text-primary mb-4">Forgot Password</h2>
                <p className="text-center text-muted-foreground mb-6">Enter your email to receive a reset link.</p>

                {message && <div className="bg-primary/10 text-primary p-3 rounded mb-4 text-sm">{message}</div>}
                {error && <div className="bg-destructive/10 text-destructive p-3 rounded mb-4 text-sm">{error}</div>}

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
                    <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-2 rounded-lg">
                        Send Reset Link
                    </button>
                </form>

                 <div className="mt-6 text-center text-sm">
                    <Link to="/login" className="text-muted-foreground hover:text-primary">Back to Login</Link>
                </div>
             </div>
        </div>
    )
}

export default ForgotPassword;
