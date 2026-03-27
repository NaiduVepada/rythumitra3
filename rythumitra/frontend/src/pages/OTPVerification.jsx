import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../api/axios';

const OTPVerification = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [email, setEmail] = useState(location.state?.email || '');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [otpSent, setOtpSent] = useState(!!location.state?.email);

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const res = await api.post('/otp/send-otp', { email });
            setSuccess(res.data.message);
            setOtpSent(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP. Check your email address.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const res = await api.post('/otp/verify-otp', { email, otp });
            setSuccess(res.data.message);

            // Redirect based on intent
            setTimeout(() => {
                if (location.state?.from === 'register') {
                    navigate('/login', { state: { message: 'Email verified! You can now login.' } });
                } else {
                    navigate('/dashboard');
                }
            }, 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card animate-fade-up">
                <div className="auth-logo">
                    <span className="logo-emoji">🛡️</span>
                    <h2>Email Verification</h2>
                    <p>Enter the code sent to your email to continue</p>
                </div>

                {error && <div className="alert alert-error mb-3">{error}</div>}
                {success && <div className="alert alert-success mb-3">{success}</div>}

                {!otpSent ? (
                    <form onSubmit={handleSendOTP}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="farmer@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
                            {loading ? 'Sending Code...' : 'Send Verification Code'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOTP}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                disabled
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Enter 6-Digit OTP</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="0 0 0 0 0 0"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                required
                                maxLength="6"
                                style={{ letterSpacing: '4px', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
                            {loading ? 'Verifying...' : 'Verify & Continue'}
                        </button>
                        <button
                            type="button"
                            className="btn-link mt-3 text-sm"
                            onClick={handleSendOTP}
                            disabled={loading}
                        >
                            Didn't get a code? Resend Code
                        </button>
                    </form>
                )}

                <div className="text-center mt-3">
                    <Link to="/login" className="text-sm">Back to Login</Link>
                </div>
            </div>
        </div>
    );
};

export default OTPVerification;
