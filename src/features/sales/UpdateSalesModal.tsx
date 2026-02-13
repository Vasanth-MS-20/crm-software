import UpdateSalesForm from "./UpdateSalesForm"
import type { Sale } from "./sales.types"

const UpdateSalesModal = ({ sale }: { sale: Sale }) => {
  const modalId = `update-sale-${sale.id}`

  const closeModal = () => {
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

      <div className="modal fade" id={modalId}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5 className="modal-title">Edit Sale</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
                <UpdateSalesForm sale={sale} onSuccess={closeModal} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UpdateSalesModal
