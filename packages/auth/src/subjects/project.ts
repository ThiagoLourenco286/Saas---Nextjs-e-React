import {z} from 'zod'
import { projectShema } from '../models/project'

export const projectSubject = z.tuple([
    z.union([z.literal('create'), 
        z.literal('delete'), 
        z.literal('manage'),
        z.literal('update'),
        z.literal('get'),]),

    z.union([z.literal('Project'), projectShema])
])

export type ProjectSubject = z.infer<typeof projectSubject>