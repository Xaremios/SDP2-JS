import {useEffect, useState} from 'react';
import {useNavigate, useLocation} from 'react-router-dom';
import {SignInForm} from "@/login/components/SignInForm.tsx";
import {useAuth} from "@/contexts/auth.ts";
import {BounceLoader} from "react-spinners";

export function LoginPage() {
    const {isAuthed, ready} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [showExpiredMessage, setShowExpiredMessage] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        if (params.get('sessionExpired') === 'true') {
            setShowExpiredMessage(true);
            navigate(location.pathname, {replace: true});
        }

        if (!ready) {
            return; // Do nothing if we don't know the auth status yet
        }

        if (isAuthed) {
            // Check if there's a redirect query parameter
            const params = new URLSearchParams(location.search);
            const redirectTo = params.get('redirect') || '/';

            navigate(redirectTo, {replace: true});
        }
    }, [ready, isAuthed, navigate, location.search]);

    // While checking auth status, show loading OR if logged in, the useEffect above will trigger navigation
    // and in the meanwhile show loading
    if (!ready || isAuthed) {
        return <BounceLoader/>;
    }

    // If ready and NOT logged in, render the actual login form.
    return (
        <>
            <title>%%Login</title>
            <div className="container mx-auto p-4 flex justify-center items-center min-h-screen">
                <div className="w-full max-w-md">
                    <h1 className="text-2xl font-bold mb-6 text-center">%%Sign In</h1>
                    {showExpiredMessage && (
                        <div
                            className="mb-4 p-3 bg-yellow-100 text-yellow-800 border border-yellow-300 rounded text-center">
                            %%Your session has expired. Please log in again.
                        </div>
                    )}
                    <SignInForm/>
                </div>
            </div>
        </>
    );
}