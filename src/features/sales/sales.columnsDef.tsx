import type { ColumnDef } from "@tanstack/react-table"
import type { Sale } from "./sales.types"
import { Can } from "@/auth/Can"
import { BiSort } from "react-icons/bi"
import UpdateSalesModal from "./UpdateSalesModal"
import DeleteSalesModal from "./DeleteSalesModal"

export const salesColumns: ColumnDef<Sale>[] = [
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Amount</span>
        <BiSort />
      </span>
    ),
  },

  {
    accessorKey: "status",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Status</span>
        <BiSort />
      </span>
    ),
  },

  {
    accessorKey: "date",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Date</span>
        <BiSort />
      </span>
    ),
  },
  
  {
    id: "actions",
    cell: ({ row }) => (
      <div className="d-flex gap-2">
        <Can action="sales:update" record={{ assignedTo: row.original.assignedTo }}>
          <UpdateSalesModal sale={row.original} />
        </Can>
        <Can action="sales:delete" record={{ assignedTo: row.original.assignedTo }}>
          <DeleteSalesModal id={row.original.id} />
        </Can>
      </div>
    ),
  },
]
