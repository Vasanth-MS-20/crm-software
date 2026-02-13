import UpdateTaskForm from "./UpdateTaskForm"
import type { Task } from "./task.types"

type Props = {
  task: Task
}

const UpdateTaskModal = ({ task }: Props) => {
  const MODAL_ID = `update-task-${task.id}`

  const closeModal = () => {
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

      <div className="modal fade" id={MODAL_ID} tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header">
              <h5 className="modal-title">Update Task</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
                <UpdateTaskForm task={task} onSuccess={closeModal} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UpdateTaskModal
