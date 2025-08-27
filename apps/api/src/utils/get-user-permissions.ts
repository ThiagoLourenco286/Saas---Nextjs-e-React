import { defineAbilityFor, type Role,  } from '@saas/auth'
import { userShema } from '@saas/auth/src/models/user'

export function getUserPermissions(userId: string, role: Role) {
  const authUser = userShema.parse({
    id: userId,
    role,
  })

  const ability = defineAbilityFor(authUser)

  return ability
}