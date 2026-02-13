import { useApiAxios } from "@/libs/useAxiosApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "./user.types";

const baseUrl = "http://localhost:3001/users";

export const useGetAllUsers = () => {
  const { apiAxios } = useApiAxios();

  return useQuery({
    queryKey: ["users"],
    queryFn: async () => apiAxios(baseUrl, { method: "GET" }),
    placeholderData: [],
  });
};

export const useGetUserById = (id: number) => {
  const { apiAxios } = useApiAxios();

  return useQuery({
    queryKey: ["users", id],
    queryFn: async () => apiAxios(`${baseUrl}/${id}`, { method: "GET" }),
    enabled: !!id,
  });
};

// export const useGetUserTabledData = ({
//   page,
//   limit,
//   search,
//   sort,
//   order,
// }: {
//   page: number;
//   limit: number;
//   search: string;
//   sort: keyof User;
//   order: "asc" | "desc";
// }) => {
//   const { apiAxios } = useApiAxios();

//   return useQuery({
//     queryKey: ["users", page, limit, search, sort, order],
//     queryFn: async () => 
//       apiAxios(
//         `${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`,
//         { method: "GET" },
//       ),
//     placeholderData: (prev) => prev,
//   });
// };

export const useGetUserTabledData = ({
  page,
  limit,
  debouncedSearch: search,
  sort,
  order,
}: {
  page: number;
  limit: number;
  debouncedSearch: string;
  sort: keyof User;
  order: "asc" | "desc";
}) => {

  page = search.length > 0 ? 1 : page

  return useQuery({
    queryKey: ["users", page, limit, search, sort, order],
    queryFn: async () => {
      
      const res = await fetch(`${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: new AbortController().signal,
      })

      if (!res.ok) throw new Error('Failed')

      const userData = await res.json()
      // console.log('resData', userData);

      return {
        userData,
        total: Number(res.headers.get('X-Total-Count'))
      }

      // return await res.json()

    },
    placeholderData: (prev) => prev,
  });
};

export const useCreateUser = () => {
  const { apiAxios } = useApiAxios();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (userData: Omit<User, "id">) =>
      apiAxios(`${baseUrl}`, { method: "POST", data: userData }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
};

export const useUpdateUser = () => {
  // console.log('update user');
  
  const { apiAxios } = useApiAxios();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, userData }: { id: number; userData: User }) =>
      apiAxios(`${baseUrl}/${id}`, { method: "PUT", data: userData }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
};

export const useDeleteUser = () => {
  const { apiAxios } = useApiAxios();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      apiAxios(`${baseUrl}/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
};
