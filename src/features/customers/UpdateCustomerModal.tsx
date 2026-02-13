import UpdateCustomerForm from "./UpdateCustomerForm"
import type { Customer } from "./customer.types"

type Props = {
  customer: Customer
}

const UpdateCustomerModal = ({ customer }: Props) => {
  const modalId = `updateCustomerModal-${customer.id}`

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

  return (
    <>
      <button
        className="btn btn-sm btn-warning"
        data-bs-toggle="modal"
        data-bs-target={`#${modalId}`}
      >
        Edit
      </button>

      <div className="modal fade" data-bs-backdrop="static" id={modalId}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5>Edit Customer</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <UpdateCustomerForm
                customer={customer}
                onSuccess={closeModal}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UpdateCustomerModal
