import type { ColumnDef } from "@tanstack/react-table"
import type { Customer } from "./customer.types"
import { Can } from "@/auth/Can"
import UpdateCustomerModal from "./UpdateCustomerModal"
import DeleteCustomerModal from "./DeleteCustomerModal"
import { BiSort } from "react-icons/bi"

export const customerColumns: ColumnDef<Customer>[] = [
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
    accessorKey: "email",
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
    accessorKey: "phone",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Phone</span>
        <BiSort />
      </span>
    ),
  },
  {
    header: "Actions",
    cell: ({ row }) => (
      <div className="d-flex gap-2">
        <Can action="customer:update" record={{ assignedTo: row.original.assignedTo }}>
          <UpdateCustomerModal customer={row.original} />
        </Can>

        <Can action="customer:delete" record={{ assignedTo: row.original.assignedTo }}>
          <DeleteCustomerModal id={row.original.id} />
        </Can>
      </div>
    ),
  },
]
