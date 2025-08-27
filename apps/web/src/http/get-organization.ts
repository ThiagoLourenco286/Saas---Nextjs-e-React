
import { api } from "./api-client";

interface GetOrganizationResponse{
  organizations : {
    id : string,
    name : string,
    slug: string,
    avatarUrl: string | null,
    role : string
  }[]
}

export async function getOrganization(){
  const result =  await api.get('organizations').json<GetOrganizationResponse>()

  return {
    result
  }
}