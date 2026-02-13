import { useState } from "react"
import { useDebounce } from "@/hooks/useDebounce"
import { useGetCustomerBySearchParams } from "./customers.api"
import DataTable from "@/components/ui/DataTable"
import { customerColumns } from "./customer.columnsDef"
import AddCustomerModal from "./AddCustomerModal"
import { Can } from "@/auth/Can"

const CustomersTable = () => {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(2)
  const [search, setSearch] = useState("")
  const [order, setOrder] = useState<"asc" | "desc">("desc")
  const debouncedSearch = useDebounce(search, 500)

  const { data, isLoading } = useGetCustomerBySearchParams({
    page,
    limit,
    search: debouncedSearch,
    sort: "name",
    order,
  })
  // console.log(page, data?.total as number);

  const totalPages = Math.ceil(data?.total as number / limit)

  if (!data) return null

  return (
    <>
      <h2>Customers</h2>

      <div className="d-flex justify-content-between mb-3">
        <input
          className="form-control w-50"
          placeholder="Search customers"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Can action="customer:create">
          <AddCustomerModal />
        </Can>
      </div>

      {isLoading && <div className="spinner-border" />}

      {!isLoading && (
        <DataTable columns={customerColumns} data={data?.customers} />
      )}

      <div className="d-flex gap-3 justify-content-center mt-2">
        <button className="btn btn-dark btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
          Prev
        </button>
        <div>Page {page} of {totalPages}</div>
        <button className="btn btn-dark btn-sm" disabled={Number(page) === Number(totalPages)} onClick={() => setPage(p => p + 1)}>
          Next
        </button>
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

export default CustomersTable
