import { useState } from "react"
import AddCustomerForm from "./AddCustomerForm"

const modalId = "addCustomerModal"

const AddCustomerModal = () => {
  const closeModal = () => {
    // const modal = document.getElementById(modalId)
    // const backdrop = document.querySelector(".modal-backdrop")
    // modal?.classList.remove("show")
    // backdrop?.remove()
    // document.body.classList.remove("modal-open")

    const btn: HTMLButtonElement | null = document.querySelector(`#${modalId} [data-bs-dismiss="modal"]`);
    if (btn) {
      btn.click(); 
    }
  }

  const [fixResetOnAdd, setFixResetOnAdd] = useState(false)

  return (
    <>
      <button className="btn btn-primary" onClick={()=> setFixResetOnAdd((p) => !p)} type="button" data-bs-toggle="modal" data-bs-target={`#${modalId}`}>
        Add Customer
      </button>

      <div className="modal fade" data-bs-backdrop="static" id={modalId}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5 className="modal-title">Add Customer</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <AddCustomerForm onSuccess={closeModal} fixResetOnAdd={fixResetOnAdd} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AddCustomerModal
