import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addTaskSchema, type AddTaskFormValues } from "./addTask.schema"
import { useCreateTask } from "./Tasks.api"
import { useEffect } from "react"

const AddTaskForm = ({ onSuccess, fixResetOnAdd }: { onSuccess: () => void, fixResetOnAdd?: boolean }) => {
  const form = useForm({
    resolver: zodResolver(addTaskSchema),
  })
  const { reset } = form
  const { formState: { errors } } = form

  const { mutateAsync, isPending } = useCreateTask()

  const onSubmit = async (data: AddTaskFormValues) => {
    await mutateAsync(data)
    reset()
    onSuccess()
  }

    useEffect(() => {
      if (fixResetOnAdd || !fixResetOnAdd) {
        reset()
      }
    }, [fixResetOnAdd, reset])

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input className="form-control mb-2" {...form.register("title")} placeholder="Title" />
      {errors.title && <span className="text-danger">{errors.title.message}</span>}

      <textarea className="form-control mb-2" placeholder="Description" {...form.register("description")} />
      {errors.description && <span className="text-danger d-block">{errors.description.message}</span>}

      <label htmlFor="" className="form-label">Due Date:</label>
      <input type="date" className="form-control mb-2" placeholder="due date" {...form.register("dueDate")} />
      {errors.dueDate && <span className="text-danger">{errors.dueDate.message}</span>}

      <select className="form-select mb-2" {...form.register("priority")}>
        <option value="">Select Priority</option>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
      </select>
      {errors.priority && <span className="text-danger">{errors.priority.message}</span>}

      <select className="form-select mb-2" {...form.register("status")}>
        <option value="">Select Status</option>
        <option value="OPEN">OPEN</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="DONE">DONE</option>
      </select>
      {errors.status && <span className="text-danger">{errors.status.message}</span>}

      <input type="number" className="form-control mb-2" placeholder="AssignedTo" {...form.register("assignedTo", { valueAsNumber: true })} />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button className="btn btn-primary d-block mt-2 float-end" disabled={isPending}>
        Add Task
      </button>
    </form>
  )
}

export default AddTaskForm
