import React from "react"
import type { User } from "./user.types"
import UserForm from "./UserForm"

const EditUserModal = ({selectedUser}: {selectedUser: User}) => {
    const modalId = `edit-user-${selectedUser.id}`

    function handleModalClose() {
        const btn: HTMLButtonElement | null = document.querySelector(`#${modalId} [data-bs-dismiss="modal"]`);
        if (btn) {
          btn.click(); 
        }
    }
    
  return (
    <>
        <button type="button" className="btn btn-sm btn-warning px-3" data-bs-toggle="modal" data-bs-target={`#${modalId}`}>
            Edit
        </button>

        <div className="modal fade"  id={modalId} tabIndex={-1} aria-labelledby={`${modalId}-label`} >
        <div className="modal-dialog">
            <div className="modal-content">
            <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">Edit User</h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
                <UserForm selectedUser={selectedUser} type="edit" closeModalOnSuccess={handleModalClose} />
            </div>
            
            </div>
        </div>
        </div>
    </>
  )
}

export default React.memo(EditUserModal)