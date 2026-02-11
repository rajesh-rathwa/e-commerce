import React from 'react'
import { Link } from 'react-router-dom'

export default function SignIn() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <div className="card p-8">
          <h1 className="text-3xl font-bold text-center mb-8">Sign In</h1>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" className="input-field" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input type="password" className="input-field" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary w-full">Sign In</button>
          </form>
          <p className="text-center mt-6 text-zinc-600">
            Don't have an account? <Link to="/signup" className="text-primary font-semibold">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
