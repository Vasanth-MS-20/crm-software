import { useGetUserTabledData } from "@/features/users/users.api"
import { usersColumns } from "./users.columnsDef"
import DataTable from "@/components/ui/DataTable"
import { can } from "@/auth/auth.services" 
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import type { User } from "./user.types"
import { useState } from "react"
import { useDebounce } from "@/hooks/useDebounce"
import AddUserModal from "./AddUserModal"

const UsersTable = () => {
  const user = useSelector((state: RootState) => state.auth.user) as User

  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(2)
  const [search, setSearch] = useState("")
  const [sort] = useState<keyof User>("createdAt")
  const [order, setOrder] = useState<"asc" | "desc">("desc")

  const debouncedSearch = useDebounce(search, 500)

  const { data, isLoading } = useGetUserTabledData({page, limit, debouncedSearch, sort, order})  
  // console.log(data?.userData);

  const totalPages = Math.ceil(data?.total as number / limit)

  if (!can(user, "user:read")) return null

  return (
    <>
      <h2>Users</h2>

      <div className="mb-3 d-flex justify-content-between align-content-center">
        <input type="search" value={search} placeholder="serach User" className="form-control w-50" onChange={(e)=> setSearch(e.target.value)} />
        <AddUserModal />
      </div>

      {isLoading && <div className="d-flex h-100 justify-content-center align-items-center gap-3">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>}

      {(!isLoading && usersColumns && data) && <DataTable columns={usersColumns} data={data?.userData as User[]} />}
      <div className="d-flex justify-content-center align-items-center gap-3">
        <button onClick={()=> setPage(page - 1)} disabled={page === 1} className="btn btn-sm btn-dark">Previous</button>
        <div>Page {page} of {totalPages}</div>
        <button onClick={()=> setPage(page + 1)} disabled={page === totalPages} className="btn btn-sm btn-dark">Next</button>
      </div>

      <div className="row mt-4">
        <div className="col-4 pe-1">
            <select name="" id="" className="form-select" onChange={(e)=> setLimit(Number(e.target.value))}>
              <option value="2" selected={limit === 2}>2</option>
              <option value="5" selected={limit === 5}>5</option>
              <option value="10" selected={limit === 10}>10</option>
              <option value="20" selected={limit === 20}>20</option>
              <option value="30" selected={limit === 30}>30</option>
              <option value="40" selected={limit === 40}>40</option>
              <option value="50" selected={limit === 50}>50</option>
            </select>
        </div>
        <div className="col-4 px-2">
            <select name="" id="" className="form-select" onChange={(e)=> setOrder(e.target.value as "asc" | "desc")}>
              <option value="asc" selected={order === 'asc'}>Asc</option>
              <option value="desc" selected={order === 'desc'}>Desc</option>
            </select>
        </div>
        <div className="col-4 ps-1">
            {/* {sort.map()} */}
        </div>
      </div>
    </>
  )
}

export default UsersTable
