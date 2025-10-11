'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'


export const LogoutButton = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.refresh()
  }
  
  return (
    <span onClick={handleLogout} role="button">
      {children}
    </span>
  )
}
