import { useState } from "react";
import AddSalesForm from "./AddSalesForm"

const AddSalesModal = () => {
  const modalId = "add-sale-modal"

  const closeModal = () => {
    const btn: HTMLButtonElement | null = document.querySelector(`#${modalId} [data-bs-dismiss="modal"]`);
    if (btn) {
      btn.click(); 
    }
  }

  const [fixResetOnAdd, setFixResetOnAdd] = useState(false)

  return (
    <>
      <button className="btn btn-primary" onClick={()=> setFixResetOnAdd((p) => !p)} type="button" data-bs-toggle="modal" data-bs-target={`#${modalId}`}>
        Add Sale
      </button>

      <div className="modal fade" id={modalId}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5 className="modal-title">Add Sale</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
                <AddSalesForm onSuccess={closeModal} fixResetOnAdd={fixResetOnAdd} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddSalesModal
