import { type ColumnDef } from "@tanstack/react-table"
import { type User } from "./user.types"
import { BiSort } from "react-icons/bi"
import EditUserModal from "./EditUserModal"
import DeleteUserModal from "./DeleteUserModal"
import { Can } from "@/auth/Can"

export const usersColumns: ColumnDef<User>[] = [
  {
    accessorKey: "fullName",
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
    accessorKey: "role",
    header: ({ column }) => (
      <span
        className="d-flex justify-content-center gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Role</span>
        <BiSort />
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    cell: ({ row }) => {
      const selectedUser = row.original

      return (
        <div className="d-flex gap-2">
          <Can action="user:update">
            <EditUserModal selectedUser={selectedUser} />
          </Can>
          <Can action="user:delete">
            <DeleteUserModal selectedUserId={selectedUser.id} />
          </Can>
        </div>
      )
    },
  },
]

// import { type ColumnDef } from "@tanstack/react-table"
// import { type User } from "./user.types"
// import { BiSort } from "react-icons/bi";
// import EditUserModal from "./EditUserModal";
// import DeleteUserModal from "./DeleteUserModal";

// export const usersColumns: ColumnDef<User>[] = [
//   {
//     accessorKey: "fullName",
//     header: () => (
//       <span className="d-flex justify-content-center gap-3 align-items-center">
//         <span>Name</span>
//         <BiSort />
//       </span>
//     ),
//   },
//   { 
//     accessorKey: "email", 
//     header: ()=> (
//       <span className="d-flex justify-content-center gap-3 align-items-center">
//         <span>Email</span>
//         <BiSort />
//       </span>
//     ) 
//   },
//   { 
//     accessorKey: "role", header: ()=> (
//       <span className="d-flex justify-content-center gap-3 align-items-center">
//         <span>Role</span>
//         <BiSort />
//       </span>
//     )
//   },
//   {
//     id: "actions",
//     header: "Actions",
//     cell: ({ row }) => {
//       const selectedUser = row.original

//       return (
//         <div className="d-flex gap-2">
//           <EditUserModal selectedUser={selectedUser} />
//           <DeleteUserModal selectedUserId={selectedUser.id} />
//           {/* <button className="btn btn-sm btn-dark" onClick={()=> console.log(selectedUser)}>View</button> */}
//         </div>
//       )
//     },
//   }
// ]



// export const usersColumns: ColumnDef<User>[] = [
//   { accessorKey: "fullName", header: "Name" },
//   { accessorKey: "email", header: "Email" },
//   { accessorKey: "role", header: "Role" },
// ]
