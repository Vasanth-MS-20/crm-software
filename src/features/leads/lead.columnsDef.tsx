import { type ColumnDef } from "@tanstack/react-table"
import type { Lead } from "./lead.types"
import { Can } from "@/auth/Can"
import { BiSort } from "react-icons/bi"
import UpdateLeadModal from "./UpdateLeadModal"
import DeleteLeadModal from "./DeleteLeadModal"

export const leadColumns: ColumnDef<Lead>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Name</span>
        <BiSort />
      </span>
    ),
  },
  {
    accessorKey: "contactInfo",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Email</span>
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
    header: "Actions",
    cell: ({ row }) => (
      <div className="d-flex gap-2">
        <Can action="lead:update" record={{ assignedTo: row.original.assignedTo }}>
          <UpdateLeadModal lead={row.original} />
        </Can>

        <Can action="lead:delete" record={{ assignedTo: row.original.assignedTo }}>
          <DeleteLeadModal id={row.original.id} />
        </Can>
      </div>
    ),
  },
]
