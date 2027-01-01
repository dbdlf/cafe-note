import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'

/** { user, isLoading, signUp, signIn, signOut } */
export function useAuth() {
  return useContext(AuthContext)
}
