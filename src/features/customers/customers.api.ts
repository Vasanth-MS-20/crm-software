import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useApiFetch } from "@/libs/useApiFetch"
import type { Customer } from "./customer.types"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"

const baseUrl = "http://localhost:3001/customers"

export const useGetAllCustomers = () => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["customers"],
    queryFn: () => apiFetch<Customer[]>(baseUrl),
  })
}

export const useGetCustomerById = (id: number) => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["customer", id],
    queryFn: () => apiFetch<Customer>(`${baseUrl}/${id}`),
    enabled: !!id,
  })
}

export const useGetFilteredCustomerByKey = (key: number, value: string | number | boolean | [] ) => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["customer", key, value],
    queryFn: () => apiFetch<Customer>(`${baseUrl}?${key}=${value}`),
    enabled: !!key,
  })
}

export const useGetCustomerBySearchParams = ({
  page,
  limit,
  search,
  sort,
  order,
}: {
  page: number
  limit: number
  search: string
  sort: keyof Customer
  order: "asc" | "desc"
}) => {
  
  // const { apiFetch } = useApiFetch()
  const { user } =  useSelector((state: RootState) => state.auth)
  const canReadAll = user?.permissions?.includes("customer:manage") || user?.permissions?.includes("customer:read")
  const canReadOwn = user?.permissions?.includes("customer:read:own")

  page = search.length > 0 ? 1 : page

  return useQuery({
    queryKey: ["customers", page, limit, search, sort, order],
    queryFn: async () => {
      if(canReadAll) {
        // const data = await apiFetch<Customer[]>(
        //   `${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`
        // )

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
          customers: data,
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
          customers: data,
          total: Number(res.headers.get('X-Total-Count'))
        }
      }

      return Promise.resolve({
        customers: [],
        total: 0
      })
    },
    placeholderData: (prev) => prev,
  })
}

export const useCreateCustomer = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: Omit<Customer, "id">) =>
      apiFetch<Customer>(baseUrl, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] }),
  })
}

export const useUpdateCustomer = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: Customer) =>
      apiFetch<Customer>(`${baseUrl}/${payload.id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] }),
  })
}

export const useDeleteCustomer = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${baseUrl}/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["customers"] }),
  })
}
