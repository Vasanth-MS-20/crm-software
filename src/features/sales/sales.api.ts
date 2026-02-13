import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useApiFetch } from "@/libs/useApiFetch"
import type { Sale } from "./sales.types"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"

const baseUrl = "http://localhost:3001/sales"

export const useGetAllSales = () => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["sales"],
    queryFn: () => apiFetch<Sale[]>(`${baseUrl}`),
    placeholderData: [],
  })
}

export const useGetSalesBySearchParams = ({
  page,
  limit,
  search,
  sort,
  order,
}: {
  page: number
  limit: number
  search: string
  sort: keyof Sale
  order: "asc" | "desc"
}) => {

  const { user } =  useSelector((state: RootState) => state.auth)
  
  const canReadAll = user?.permissions?.includes("lead:manage") || 
    user?.permissions?.includes("lead:read")
  const canReadOwn = user?.permissions?.includes("lead:read:own")

  page = search ? 1 : page

  return useQuery({
    queryKey: ["sales", page, limit, search, sort, order, user?.id, canReadAll, canReadOwn],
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
          sales: data,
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
          sales: data,
          total: Number(res.headers.get('X-Total-Count'))
        }
      }

      return Promise.resolve({
        sales: [],
        total: 0
      })

    },
    placeholderData: (prev) => prev,
  })
}

export const useGetSalesById = (id: number) => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["sale", id],
    queryFn: () => apiFetch<Sale>(`${baseUrl}/${id}`),
    enabled: !!id,
  })
}

export const useCreateSale = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: Omit<Sale, "id">) =>
      apiFetch<Sale>(baseUrl, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sales"] }),
  })
}

export const useUpdateSale = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: Sale) =>
      apiFetch<Sale>(`${baseUrl}/${payload.id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sales"] }),
  })
}

export const useDeleteSale = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${baseUrl}/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sales"] }),
  })
}
