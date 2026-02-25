import React, { useState } from 'react';

interface EmailFormProps {
    onSubmit: (email: string) => void;
    isLoading: boolean;
}

export const EmailForm: React.FC<EmailFormProps> = ({ onSubmit, isLoading }) => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && email.includes('@')) {
            onSubmit(email);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="email-form">
            <div className="input-group">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="email-input"
                    required
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary submit-btn"
                >
                    {isLoading ? 'Checking...' : 'Check Now'}
                </button>
            </div>
            <p className="form-hint">
                Join our security newsletter & check your exposure instantly.
            </p>
        </form>
    );
};
