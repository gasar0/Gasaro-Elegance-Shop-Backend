import React from 'react'

function Login() {
    return (
        <div className='flex flex-col justify-center items-center min-h-screen'>
            <form className='flex flex-col justify-center items-center border p-3.5 rounded-2xl shadow-2xl border-green-500'>
                <h1 className='header'>Login</h1>
                <div>
                    <div className='flex flex-col m-2'>
                        <label>Username</label>
                        <input className = 'input'type="text" />
                    </div>
                    <div className='flex flex-col m-2'> 
                        <label>Password</label>
                        <input className='input' type="password" />
                    </div>
                    
                </div>
                <button className='border pl-2 pr-2 mt-2 rounded-2xl cursor-pointer'>Login</button>
            </form>
        </div>
    )
}

export default Login