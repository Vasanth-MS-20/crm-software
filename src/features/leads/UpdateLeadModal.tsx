import UpdateLeadForm from "./UpdateLeadForm"
import type { Lead } from "./lead.types"

type Props = {
  lead: Lead
}

const UpdateLeadModal = ({ lead }: Props) => {
  const MODAL_ID = `update-lead-${lead.id}`

  const closeModal = () => {
    // const el = document.getElementById(MODAL_ID)
    // if (el) (window as any).bootstrap.Modal.getInstance(el)?.hide()

    const btn: HTMLButtonElement | null = document.querySelector(`#${MODAL_ID} [data-bs-dismiss="modal"]`);
      if (btn) {
        btn.click(); 
      }
    }

  return (
    <>
      <button
        className="btn btn-sm btn-warning"
        data-bs-toggle="modal"
        data-bs-target={`#${MODAL_ID}`}
      >
        Edit
      </button>

      <div className="modal fade" id={MODAL_ID}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5 className="modal-title">Edit Lead</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <UpdateLeadForm lead={lead} onSuccess={closeModal} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UpdateLeadModal
