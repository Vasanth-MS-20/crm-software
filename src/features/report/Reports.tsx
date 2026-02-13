import { useState } from "react"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import type { User } from "@/features/users/user.types"
import { useGetAllSales } from "../sales/sales.api"

const Reports = () => {
  const user = useSelector((state: RootState) => state.auth.user) as User

  // FILTER STATE
  const [status, setStatus] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [page, setPage] = useState(1)
  const [limit] = useState(5)

  const isSales = user.role === "SALES"

  // DATA FETCH
  const { data: salesData, isLoading } = useGetAllSales()
  const data = salesData

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" />
      </div>
    )
  }

  // FILTER LOGIC
  let filteredSales = data ?? []

  if (isSales) {
    filteredSales = filteredSales.filter(
      (s) => s.assignedTo === user.id
    )
  }

  if (status) {
    filteredSales = filteredSales.filter(
      (s) => s.status === status
    )
  }

  if (fromDate) {
    filteredSales = filteredSales.filter(
      (s) => new Date(s.date) >= new Date(fromDate)
    )
  }

  if (toDate) {
    filteredSales = filteredSales.filter(
      (s) => new Date(s.date) <= new Date(toDate)
    )
  }

  // PAGINATION
  const total = filteredSales.length
  const totalPages = Math.ceil(total / limit)

  const paginatedSales = filteredSales.slice(
    (page - 1) * limit,
    page * limit
  )

  // AGGREGATES
  const totalRevenue = filteredSales.reduce(
    (sum, s) => s.status === "WON" || s.status === "NEGOTIATION" ? sum + s.amount : sum,
    0
  )

  const averageDeal =
    filteredSales.length > 0
      ? Math.round(totalRevenue / filteredSales.length)
      : 0

  return (
    <div className="container-fluid pb-4 pt-2">
      <h3 className="mb-4">Reports</h3>

      {/* FILTERS */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">All</option>
                <option value="WON">WON</option>
                <option value="LOST">LOST</option>
                <option value="NEGOTIATION">NEGOTIATION</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-control"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">To Date</label>
              <input
                type="date"
                className="form-control"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>

            <div className="col-md-3 d-flex align-items-end">
              <button className="btn btn-outline-secondary w-100">
                Export CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* METRICS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Total Deals</h6>
              <h4>{filteredSales.length}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Total Revenue</h6>
              <h4>₹ {totalRevenue.toLocaleString()}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Avg Deal Value</h6>
              <h4>₹ {averageDeal.toLocaleString()}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {paginatedSales.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.date}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          s.status === "WON"
                            ? "success"
                            : s.status === "LOST"
                            ? "danger"
                            : "warning"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td>₹ {s.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="d-flex justify-content-center gap-3 mt-3">
            <button
              className="btn btn-sm btn-dark"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              className="btn btn-sm btn-dark"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports
