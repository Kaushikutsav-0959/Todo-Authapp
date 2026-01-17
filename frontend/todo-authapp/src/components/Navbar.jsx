import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav
            className=
            "flex items-center justify-between px-6 py-4 text-white border-b shadow-md bg-slate-900"
        >
            <h1 className="text-xl font-bold">To Do Auth App</h1>
            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span className="text-sm">Hi, {user.name}</span>
                        <button
                            onClick={logout}
                            className="px-3 py-1 text-white transition bg-red-500 rounded hover:bg-red-600 "
                            aria-label='Logout'
                        >Log Out</button>
                    </>
                ) : (
                        <>
                            <Link to="/login" className="text-blue-600 hover:underline">Log In</Link>
                            <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
                        </>
                )}
            </div>
        </nav>
            )
}

export default Navbar;