import axios, { type AxiosRequestConfig } from "axios";
import { useAuth } from "@clerk/clerk-react";

export const useApiAxios = () => {
  const { getToken } = useAuth();

  const apiAxios = async <T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<T> => {
    const token = await getToken();

    const controller = new AbortController();

    const response = await axios({
      url,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        ...config?.headers,
      },
      ...config,
    });

    return response.data as T;
  };

  return { apiAxios };
};

/* 
usage:

const user = await apiAxios<CreateUserResponse>("/api/users", {
  method: "GET",
});

const user = await apiAxios<CreateUserResponse>("/api/users", {
  method: "POST",
  data: payload, 
});

await apiAxios("/api/users/1", {
  method: "PUT",
  data: { name: "Updated Name" },
});

await apiAxios("/api/users/1", {
  method: "DELETE",
});

*/

/* 
------------- AXIOS SYNTAX -------------
import axios from "axios";

const controller = new AbortController();

axios.get(apiUrl, {
    withCredentials: true,
    signal: controller.signal,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
    },
});

axios.post(
  apiUrl,
  data, // 👈 body → data 
  {
    withCredentials: true,
    signal: controller.signal,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
    },
  }
);

axios.put(
  apiUrl,
  data,
  {
    withCredentials: true,
    signal: controller.signal,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
    },
  }
);

axios.delete(apiUrl, {
  withCredentials: true,
  signal: controller.signal,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  },
});

// delete with body
axios.delete(apiUrl, {
  data: { id: 1 }, // 👈 axios allows body in delete
  withCredentials: true,
  signal: controller.signal,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  },
});

*/

/* 
  error handling:
    try {}
    catch (error) {
      if(isAxiosError(error)) {
        console.log(error.message)
      }
    }
    finally {}
*/


