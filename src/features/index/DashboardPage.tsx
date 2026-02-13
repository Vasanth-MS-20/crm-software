import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import type { User } from "@/features/users/user.types"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts"
import { useGetAllCustomers } from "../customers/customers.api"
import { useGetAllLeads } from "../leads/leads.api"
import { useGetAllSales } from "../sales/sales.api"
import type { Sale } from "../sales/sales.types"

const COLORS = ["#198754", "#dc3545", "#ffc107"]

const DashboardPage = () => {
  const user = useSelector((state: RootState) => state.auth.user) as User

  const isSales = user.role === "SALES"

  /* -------------------- QUERIES -------------------- */

  const { data: customersData, isLoading: customersIsLoading } = useGetAllCustomers()
  const { data: leadsData, isLoading: leadsIsLoading } = useGetAllLeads()
  const { data: salesData, isLoading: salesIsLoading } = useGetAllSales()

  if (
    customersIsLoading ||
    leadsIsLoading ||
    salesIsLoading
  ) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" />
      </div>
    )
  }

  /* -------------------- DATA FILTERING -------------------- */

  const customers = isSales
    ? customersData?.filter(c => c.assignedTo === user.id)
    : customersData

  const leads = isSales
    ? leadsData?.filter(l => l.assignedTo === user.id)
    : leadsData

  const sales = isSales
    ? salesData?.filter(s => s.assignedTo === user.id)
    : salesData

  /* -------------------- METRICS -------------------- */

  const totalRevenue = sales?.reduce(
    (sum: number, s: Sale) => (s.status === "WON" || s.status === "NEGOTIATION") ? sum + s.amount : sum,
    0
  )

  const salesStatusData = [
    { name: "WON", value: sales?.filter(s => s.status === "WON").length },
    { name: "LOST", value: sales?.filter(s => s.status === "LOST").length },
    { name: "NEGOTIATION", value: sales?.filter(s => s.status === "NEGOTIATION").length },
  ]

  const monthlyRevenue = Object.values(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sales?.reduce((acc: any, sale: Sale) => {
      const month = new Date(sale.date).toLocaleString("default", {
        month: "short",
      })
      acc[month] = acc[month] || { month, revenue: 0 }
      acc[month].revenue = sale.status === "WON" || sale.status === "NEGOTIATION" ? acc[month].revenue + sale.amount : acc[month].revenue
      return acc
    }, {})
  )

  const monthlyStatusData = (sales && Object.values(
  sales.reduce((acc, sale) => {
    const month = new Date(sale.date).toLocaleString("default", {
      month: "short",
    })

    if (!acc[month]) {
      acc[month] = {
        month,
        WON: 0,
        LOST: 0,
        NEGOTIATION: 0,
      }
    }

    acc[month][sale.status] += 1

    return acc
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }, {} as Record<string, any>))
)


  const recentSales = [...(sales ?? [])]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 5)

  /* -------------------- UI -------------------- */

  return (
    <div className="container-fluid pb-4">
      <h2 className="mb-4">Dashboard</h2>

      {/* SUMMARY CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Total Customers</h6>
              <h4>{customers?.length}</h4>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Total Leads</h6>
              <h4>{leads?.length}</h4>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Total Sales</h6>
              <h4>{sales?.length}</h4>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-lg-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6>Total Revenue</h6>
              <h4>₹ {totalRevenue?.toLocaleString()}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* CHARTS */}
      <div className="row g-4 mb-4">
        {/* Pie Chart */}
        <div className="col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="mb-3 text-center">Sales Status</h6>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={salesStatusData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    label
                  >
                    {salesStatusData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="mb-3 text-center">Monthly Revenue</h6>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyRevenue}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip contentStyle={{background: "#212529"}} itemStyle={{ color: "#fff" }} labelStyle={{ color: "#fff" }} />
                  <Bar dataKey="revenue" fill="#198754" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* stacked bar chart */}
        <div className="col-lg-4">
            <div className="card shadow-sm h-100">
                <div className="card-body">
                <h6 className="mb-3 text-center">Monthly Sales Status</h6>

                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={monthlyStatusData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip contentStyle={{background: "#212529"}} itemStyle={{ color: "#fff" }} labelStyle={{ color: "#fff" }} />
                    <defs>
                        <linearGradient id="wonGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2ecc71" />
                            <stop offset="100%" stopColor="#198754" />
                        </linearGradient>

                        <linearGradient id="lostGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ff6b6b" />
                            <stop offset="100%" stopColor="#dc3545" />
                        </linearGradient>

                        <linearGradient id="negotiationGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ffd166" />
                            <stop offset="100%" stopColor="#ffc107" />
                        </linearGradient>
                    </defs>

                    <Bar dataKey="WON" stackId="a" fill="url(#wonGradient)" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="LOST" stackId="a" fill="url(#lostGradient)" radius={[0, 0, 0, 0]} />
                    <Bar
                    dataKey="NEGOTIATION"
                    stackId="a"
                    fill="url(#negotiationGradient)"
                    radius={[0, 0, 0, 0]}
                />
                    </BarChart>
                </ResponsiveContainer>
                </div>
            </div>
        </div>

      </div>

      {/* RECENT SALES */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h6 className="mb-3">Recent Sales</h6>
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
                {recentSales.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.date}</td>
                    <td>
                      <span className={`badge bg-${s.status === "WON" ? "success" : s.status === "LOST" ? "danger" : "warning"}`}>
                        {s.status}
                      </span>
                    </td>
                    <td>₹ {s.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
