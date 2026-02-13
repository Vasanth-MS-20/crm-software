import { useRef } from "react"
import { useDeleteCustomer } from "./customers.api"

type Props = {
  id: number
}

const DeleteCustomerModal = ({ id }: Props) => {
  const modalId = `delete-customer-${id}`
  const { mutateAsync, isPending } = useDeleteCustomer()
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const closeModal = () => {
    closeBtnRef.current?.click()
  }

  const handleDelete = async () => {
    await mutateAsync(id)
    closeModal()
  }

  return (
    <>
      <button
        className="btn btn-sm btn-danger"
        data-bs-toggle="modal"
        data-bs-target={`#${modalId}`}
      >
        Delete
      </button>

      <div className="modal fade" data-bs-backdrop="static" id={modalId} tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3">
            <div className="modal-header visually-hidden">
              <h5 className="mb-3">Delete Customer</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <h5 className="mb-3">Delete Customer</h5>

            <p className="text-muted">
              Are you sure you want to delete this customer?
              <br />
              <strong>This action cannot be undone.</strong>
            </p>

            <div className="d-flex justify-content-end gap-2">
              <button ref={closeBtnRef} className="btn btn-secondary" data-bs-dismiss="modal" onClick={closeModal}>
                Cancel
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={handleDelete}
                disabled={isPending}
              >
                {isPending ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DeleteCustomerModal
