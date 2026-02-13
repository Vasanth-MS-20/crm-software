import { useRef } from "react"
import { useDeleteSale } from "./sales.api"

const DeleteSalesModal = ({ id }: { id: number }) => {
  const modalId = `delete-sale-${id}`
  const { mutate, isPending } = useDeleteSale()
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const closeModal = () => {
    closeBtnRef.current?.click()
  }

  const handleDelete = () => {
    mutate(id, {
      onSuccess: closeModal,
    })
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

      <div className="modal fade" id={modalId}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3">
            <h6>Are you sure?</h6>
            <p className="text-muted">
              Are you sure you want to delete this sale?
              <br />
              <strong>This action cannot be undone.</strong>
            </p>

            <div className="d-flex justify-content-end gap-2">
              <button ref={closeBtnRef} className="btn btn-secondary" data-bs-dismiss="modal" onClick={closeModal}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={isPending}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DeleteSalesModal
