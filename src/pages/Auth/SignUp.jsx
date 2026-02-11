import React from 'react'
import { Link } from 'react-router-dom'

export default function SignUp() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <div className="card p-8">
          <h1 className="text-3xl font-bold text-center mb-8">Sign Up</h1>
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">First Name</label>
                <input type="text" className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Last Name</label>
                <input type="text" className="input-field" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input type="password" className="input-field" />
            </div>
            <button type="submit" className="btn-primary w-full">Sign Up</button>
          </form>
          <p className="text-center mt-6 text-zinc-600">
            Already have an account? <Link to="/signin" className="text-primary font-semibold">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
