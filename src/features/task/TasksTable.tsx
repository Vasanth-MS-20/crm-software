import { useState } from "react"
import { useDebounce } from "@/hooks/useDebounce"
import DataTable from "@/components/ui/DataTable"
import { taskColumns } from "./task.columnsDef"
import { useGetTasksBySearchParams } from "./Tasks.api"
import AddTaskModal from "./AddTaskModal"
import type { Task } from "./task.types"
import { Can } from "@/auth/Can"

const TasksTable = () => {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(2)
  const [search, setSearch] = useState("")
  const [order, setOrder] = useState<"asc" | "desc">("desc")
  const debouncedSearch = useDebounce(search, 500)

  const { data, isLoading } = useGetTasksBySearchParams({
    page,
    limit,
    search: debouncedSearch,
    sort: "id",
    order,
  })

  const totalPages = Math.ceil((data?.total ?? 0) / limit)

  if (!data) return null

  return (
    <>
      <h2>Tasks</h2>

      <div className="d-flex justify-content-between mb-3">
        <input
          className="form-control w-50"
          placeholder="Search task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Can action="task:create">
          <AddTaskModal />
        </Can>
      </div>

      {isLoading && <div className="spinner-border" />}

      {data && (
        <DataTable columns={taskColumns} data={data.tasks as Task[]} />
      )}
      
      <div className="d-flex gap-3 mt-3 justify-content-center">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="btn btn-sm btn-dark">Prev</button>
        <span>{page} / {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="btn btn-sm btn-dark">Next</button>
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
            <select name="" id="" className="form-select" value={order} onChange={(e)=> setOrder(e.target.value as "asc" | "desc")}>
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

export default TasksTable
