import React from 'react'

function Header() {
    return (
        <header>
            <nav>
                <a href="/">Home</a>
                <a href="/jobs">Find Jobs</a>
                <a href="/companies">Companies</a>
            </nav>

            <div className="logo">
                <h2>Job Portal</h2>
            </div>


            <div className="header-actions">
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
            </div>
        </header>
    )
}

export default Header