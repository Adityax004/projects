import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const onSubmit = async (data) => {
        try {
            await api.post('/auth/reset-password', { token, newPassword: data.password });
            setMessage('Password reset successfully!');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
             setError(err.response?.data?.message || 'Reset failed');
        }
    };

    if (!token) return <div className="text-center mt-10">Invalid URL</div>;

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
             <div className="w-full max-w-md bg-card p-8 rounded-xl shadow-lg border border-border">
                <h2 className="text-2xl font-bold text-center text-primary mb-4">Reset Password</h2>

                {message && <div className="bg-primary/10 text-primary p-3 rounded mb-4 text-sm">{message}</div>}
                {error && <div className="bg-destructive/10 text-destructive p-3 rounded mb-4 text-sm">{error}</div>}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium mb-1">New Password</label>
                        <input 
                            {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 chars'} })}
                            type="password" 
                            className="w-full p-2 rounded-lg bg-secondary border border-border focus:ring-2 focus:ring-primary focus:outline-none"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-destructive text-xs mt-1">{errors.password.message}</p>}
                    </div>
                    <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-2 rounded-lg">
                        Update Password
                    </button>
                </form>
             </div>
        </div>
    )
}

export default ResetPassword;
