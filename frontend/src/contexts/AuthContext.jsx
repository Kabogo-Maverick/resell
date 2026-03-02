import React, { createContext, useState, useEffect } from 'react'
import axios from '../api/axios'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // attempt to load user if token exists
  const fetchMe = async () => {
    try {
      const res = await axios.get('users/me/')
      setUser(res.data)
      setError(null)
    } catch (err) {
      console.log('fetchMe failed', err)
      setUser(null)
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('access')
    if (token) {
      fetchMe().finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (username, password) => {
    const res = await axios.post('token/', { username, password })
    localStorage.setItem('access', res.data.access)
    localStorage.setItem('refresh', res.data.refresh)
    await fetchMe()
  }

  const logout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    setUser(null)
  }

  const register = async (data) => {
    // expects {username,email,password,...}
    await axios.post('users/', data)
    // auto login
    await login(data.username, data.password)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, error }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
