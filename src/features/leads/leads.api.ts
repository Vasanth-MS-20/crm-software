import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useApiFetch } from "@/libs/useApiFetch"
import type { Lead } from "./lead.types"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"

const baseUrl = "http://localhost:3001/leads"

export const useGetAllLeads = () => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["leads"],
    queryFn: () => apiFetch<Lead[]>(baseUrl),
  })
}

export const useGetLeadById = (id: number) => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["leads", id],
    queryFn: () => apiFetch<Lead>(`${baseUrl}/${id}`),
    enabled: !!id,
  })
}

export const useGetLeadsBySearchParams = ({
  page,
  limit,
  search,
  sort,
  order,
}: {
  page: number
  limit: number
  search: string
  sort: keyof Lead
  order: "asc" | "desc"
}) => {

    // const { apiFetch } = useApiFetch()
  const { user } =  useSelector((state: RootState) => state.auth)
  
  const canReadAll = user?.permissions?.includes("lead:manage") || 
    user?.permissions?.includes("lead:read")
  const canReadOwn = user?.permissions?.includes("lead:read:own")
  
  page = search ? 1 : page

  return useQuery({
    queryKey: ["leads", page, limit, search, sort, order, user?.id,  canReadAll ? "ALL" : "OWN",],
    queryFn: async () => {

      if(canReadAll) {
        const res = await fetch(
          `${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )
  
        if (!res.ok) throw new Error('Failed')
  
        const data = await res.json()
  
        return {
          leads: data,
          total: Number(res.headers.get('X-Total-Count')) // json-server limitation
        }
      }

      if(canReadOwn) {
        const res = await fetch(
          `${baseUrl}?assignedTo=${user?.id}&_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`,
          // `${baseUrl}?assignedTo=${user?.id}&_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`,
          {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        )

        if (!res.ok) throw new Error('Failed')

        const data = await res.json()
  
        return {
          leads: data,
          total: Number(res.headers.get('X-Total-Count'))
        }
      }

      return Promise.resolve({
        leads: [],
        total: 0
      })

    },
    placeholderData: (prev) => prev,
  })
}

export const useCreateLead = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: Omit<Lead, "id">) =>
      apiFetch(baseUrl, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  })
}

export const useUpdateLead = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...data }: Lead) =>
      apiFetch(`${baseUrl}/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  })
}

export const useDeleteLead = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch(`${baseUrl}/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  })
}
