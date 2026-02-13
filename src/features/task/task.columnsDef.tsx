import type { ColumnDef } from "@tanstack/react-table"
import type { Task } from "./task.types"
import { Can } from "@/auth/Can"
import { BiSort } from "react-icons/bi"
import UpdateTaskModal from "./UpdateTaskModal"
import DeleteTaskModal from "./DeleteTaskModal"

export const taskColumns: ColumnDef<Task>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Title</span>
        <BiSort />
      </span>
    ),
  },
  {
    accessorKey: "priority",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Priority</span>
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
        <Can action="task:update" record={{ assignedTo: row.original.assignedTo }}>
          <UpdateTaskModal task={row.original} />
        </Can>

        <Can action="task:delete" record={{ assignedTo: row.original.assignedTo }}>
          <DeleteTaskModal task={row.original} />
        </Can>
      </div>
    ),
  },
]
