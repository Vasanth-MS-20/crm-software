import { useRef } from "react"
import { useDeleteTask } from "./Tasks.api"
import type { Task } from "./task.types"

type Props = {
  task: Task
}

const DeleteTaskModal = ({ task }: Props) => {
  const MODAL_ID = `delete-task-${task.id}`
  const { mutateAsync, isPending } = useDeleteTask()
  
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const closeModal = () => {
    closeBtnRef.current?.click()
  }

  const onDelete = async () => {
    await mutateAsync(task.id)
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

      <div className="modal fade" id={MODAL_ID} tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3">
            <h5>Delete Task</h5>
            <p className="text-muted">
              Are you sure you want to delete this {task?.title}?
              <br />
              <strong>This action cannot be undone.</strong>
            </p>

            <div className="d-flex gap-2 justify-content-end">
              <button ref={closeBtnRef} className="btn btn-secondary" data-bs-dismiss="modal" onClick={closeModal}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={onDelete}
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

export default DeleteTaskModal
