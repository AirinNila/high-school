import { hasEnvVars } from '@/lib/utils'
import { HeaderClient } from './HeaderClient'
import { EnvVarWarning } from '../env-var-warning'
import { AuthButton } from './auth-button'

export function Header() {
  const navbarActions = !hasEnvVars ? <EnvVarWarning /> : <AuthButton />

  return <HeaderClient navbarActions={navbarActions} />
}
