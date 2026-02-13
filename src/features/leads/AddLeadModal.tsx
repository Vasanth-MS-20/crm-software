import { useState } from "react";
import AddLeadForm from "./AddLeadForm"

const MODAL_ID = "addLeadModal"

const AddLeadModal = () => {
  const closeModal = () => {
    const btn: HTMLButtonElement | null = document.querySelector(`#${MODAL_ID} [data-bs-dismiss="modal"]`);
    if (btn) {
      btn.click(); 
    }
  }

  const [fixResetOnAdd, setFixResetOnAdd] = useState(false)

  return (
    <>
      <button className="btn btn-primary" onClick={()=> setFixResetOnAdd((p) => !p)} type="button" data-bs-toggle="modal" data-bs-target={`#${MODAL_ID}`}>
        Add Lead
      </button>

      <div className="modal fade" id={MODAL_ID}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5 className="modal-title">Add Lead</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <AddLeadForm onSuccess={closeModal} fixResetOnAdd={fixResetOnAdd} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddLeadModal
