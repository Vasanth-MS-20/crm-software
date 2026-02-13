import React from "react"
import { useDeleteUser } from "./users.api"

const DeleteUserModal = ({ selectedUserId }: {selectedUserId: number} ) => {
    const modalId = `delete-user-${selectedUserId}`
    const deleteUser = useDeleteUser()

    function handleModalClose() {
        const btn: HTMLButtonElement | null = document.querySelector(`#${modalId} [data-bs-dismiss="modal"]`);
        if (btn) {
          btn.click(); 
        }
    }

    const onDeleteHandler = () => {
        deleteUser.mutate(selectedUserId, {
          onSuccess: ()=> {
            handleModalClose?.()
        }})
    }
  return (
    <>
        <button type="button" className="btn btn-danger btn-sm px-3" data-bs-toggle="modal"  data-bs-target={`#${modalId}`}>
            Delete
        </button>

        <div className="modal fade" id={modalId} tabIndex={-1} aria-labelledby={`${modalId}-label`}>
        <div className="modal-dialog">
            <div className="modal-content">
            <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">Are you sure you want to delete this user? (#{selectedUserId})</h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
                <p className="text-muted">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">cancel</button>
                <button type="button" className="btn btn-danger" onClick={()=> onDeleteHandler()}>Delete</button>
            </div>
            </div>
        </div>
        </div>
    </>
  )
}

export default React.memo(DeleteUserModal)