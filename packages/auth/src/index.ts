import { createMongoAbility, CreateAbility, MongoAbility, AbilityBuilder } from '@casl/ability';
import { User } from './models/user';
import { permissions } from './permissions';
import { userSubject } from './subjects/user';
import { projectSubject } from './subjects/project';
import { z } from 'zod';
import { organizationSubject } from './subjects/organization';
import { inviteSubject } from './subjects/invite';
import { billingSubject } from './subjects/billing';
export * from './roles'

// const actions = ['manage','create', 'invite' , 'delete'] as const;
// const subjects = ['User','Project' , 'all'] as const;
// type AppAbilities = UserSubject | ProjectSubject | ['manage' , 'all']

const appAbilitiesShema = z.union([
  projectSubject,
  userSubject,
  organizationSubject,
  inviteSubject,
  billingSubject,

  z.tuple([
    z.literal('manage'),
    z.literal('all')
  ])
])

export type AppAbilities = z.infer<typeof appAbilitiesShema>

export type AppAbility = MongoAbility<AppAbilities>;
export const createAppAbility = createMongoAbility as CreateAbility<AppAbility>;

export function defineAbilityFor(user : User){
  const builder = new AbilityBuilder(createAppAbility)

  if(typeof permissions[user.role] !== 'function'){
    throw new Error(`Permissions for role ${user.role} not found.`)
  }

  permissions[user.role](user , builder)

  const ability = builder.build({
    detectSubjectType(subject) {
      return subject.__typename
    },
  })

  ability.can = ability.can.bind(ability)
  ability.cannot = ability.can.bind(ability)

  return ability

}