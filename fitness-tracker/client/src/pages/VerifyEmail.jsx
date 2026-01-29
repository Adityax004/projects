import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const [status, setStatus] = useState('verifying'); // verifying, success, error

    useEffect(() => {
        if (!token) {
            setStatus('error');
            return;
        }

        const verify = async () => {
            try {
                // We use raw axios here because this route might be used without AuthContext initialization properly if deep linked
                // But typically we should use our api instance if possible. Let's use hardcoded URL to be safe for this specific standalone flow
                await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/verify-email?token=${token}`);
                setStatus('success');
            } catch (error) {
                setStatus('error');
            }
        };

        verify();
    }, [token]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md bg-card p-8 rounded-xl shadow-lg border border-border text-center">
                
                {status === 'verifying' && (
                    <>
                        <h2 className="text-2xl font-bold mb-4">Verifying Email...</h2>
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <h2 className="text-2xl font-bold text-primary mb-4">Email Verified!</h2>
                        <p className="text-muted-foreground mb-6">Your account has been successfully verified.</p>
                        <Link to="/login" className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg font-bold">
                            Go to Login
                        </Link>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <h2 className="text-2xl font-bold text-destructive mb-4">Verification Failed</h2>
                        <p className="text-muted-foreground mb-6">The link may be invalid or expired.</p>
                        <Link to="/login" className="text-primary hover:underline">
                            Back to Login
                        </Link>
                    </>
                )}

            </div>
        </div>
    );
};

export default VerifyEmail;
