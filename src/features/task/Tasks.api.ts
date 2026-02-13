import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useApiFetch } from "@/libs/useApiFetch"
import type { Task } from "./task.types"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"

const baseUrl = "http://localhost:3001/tasks"

export const useGetAllTasks = () => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ["tasks"],
    queryFn: () => apiFetch<Task[]>(baseUrl),
  })
}

export const useGetTaskById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ["task", id],
    queryFn: () => apiFetch<Task>(`${baseUrl}/${id}`),
    enabled: !!id,
  })
}

export const useGetTasksBySearchParams = ({
  page,
  limit,
  search,
  sort,
  order,
}: {
  page: number
  limit: number
  search: string
  sort: keyof Task
  order: "asc" | "desc"
}) => {
    
  const { user } =  useSelector((state: RootState) => state.auth)
  const canReadAll = user?.permissions?.includes("task:manage") || user?.permissions?.includes("task:read")
  const canReadOwn = user?.permissions?.includes("task:read:own")

  page = search ? 1 : page

  return useQuery({
    queryKey: ["tasks", page, limit, search, sort, order, user?.id,  canReadAll ? "ALL" : "OWN",],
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
          tasks: data,
          total: Number(res.headers.get('X-Total-Count')) // json-server limitation
        }
      }

      if(canReadOwn) {
        const res = await fetch(
          `${baseUrl}?assignedTo=${user?.id}&_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`,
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
          tasks: data,
          total: Number(res.headers.get('X-Total-Count'))
        }
      }

      return Promise.resolve({
        tasks: [],
        total: 0
      })
    },
    placeholderData: (prev) => prev,
  })
}

export const useCreateTask = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: Omit<Task, "id">) =>
      apiFetch<Task>(baseUrl, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  })
}

export const useUpdateTask = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...payload }: Task) =>
      apiFetch<Task>(`${baseUrl}/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  })
}

export const useDeleteTask = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${baseUrl}/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  })
}
