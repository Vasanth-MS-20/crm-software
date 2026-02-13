import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateTaskSchema, type UpdateTaskFormValues } from "./updateTask.schema"
import { useUpdateTask } from "./Tasks.api"
import type { Task } from "./task.types"

type Props = {
  task: Task
  onSuccess: () => void
}

const UpdateTaskForm = ({ task, onSuccess }: Props) => {
  const form = useForm({
    resolver: zodResolver(updateTaskSchema),
  })
  const { reset } = form
  const { formState: { errors } } = form

  const { mutateAsync, isPending } = useUpdateTask()

  // important: reset form when modal opens
  useEffect(() => {
    reset(task)
  }, [task, reset])

  const onSubmit = async (data: UpdateTaskFormValues) => {
    await mutateAsync({ id: task.id, ...data })
    onSuccess()
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input
        className="form-control mb-2"
        {...form.register("title")}
        placeholder="Title"
      />
      {errors.title && <span className="text-danger">{errors.title.message}</span>}

      <textarea
        className="form-control mb-2"
        {...form.register("description")}
      />
      {errors.description && <span className="text-danger">{errors.description.message}</span>}

      <input
        type="date"
        className="form-control mb-2"
        {...form.register("dueDate")}
      />
      {errors.dueDate && <span className="text-danger">{errors.dueDate.message}</span>}

      <select className="form-select mb-2" {...form.register("priority")}>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
      </select>
      {errors.priority && <span className="text-danger">{errors.priority.message}</span>}

      <select className="form-select mb-3" {...form.register("status")}>
        <option value="OPEN">OPEN</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="DONE">DONE</option>
      </select>
      {errors.status && <span className="text-danger">{errors.status.message}</span>}

      <button className="btn btn-warning d-block mt-2 float-end" disabled={isPending}>
        Update Task
      </button>
    </form>
  )
}

export default UpdateTaskForm
