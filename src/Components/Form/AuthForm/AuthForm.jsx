import './AuthForm.css';

export default function AuthForm ({children}){
    return (
        <div className="auth-form-container d-flex align-items-center justify-content-center flex-column gap-3">
            {children}
        </div>
    );
}