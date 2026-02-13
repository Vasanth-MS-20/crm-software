import { useRef } from "react"
import { useDeleteLead } from "./leads.api"

const DeleteLeadModal = ({ id }: { id: number }) => {
  const MODAL_ID = `delete-lead-${id}`
  const { mutateAsync, isPending } = useDeleteLead()
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const closeModal = () => {
    // const el = document.getElementById(MODAL_ID)
    // if (el) (window as any).bootstrap.Modal.getInstance(el)?.hide()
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
        data-bs-target={`#${MODAL_ID}`}
      >
        Delete
      </button>

      <div className="modal fade" id={MODAL_ID}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3">
            <h5>Confirm Delete</h5>
            <p className="text-muted">
              Are you sure you want to delete this lead?
              <br />
              <strong>This action cannot be undone.</strong>
            </p>

            <div className="d-flex gap-2 justify-content-end">
              <button ref={closeBtnRef} className="btn btn-secondary" data-bs-dismiss="modal" onClick={closeModal}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                disabled={isPending}
                onClick={handleDelete}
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

export default DeleteLeadModal
