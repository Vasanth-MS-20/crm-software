import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addLeadSchema, type AddLeadFormData } from "./addLead.schema"
import { useCreateLead } from "./leads.api"
import { useEffect } from "react"

const AddLeadForm = ({ onSuccess, fixResetOnAdd }: { onSuccess: () => void, fixResetOnAdd?: boolean }) => {
  const form = useForm({
    resolver: zodResolver(addLeadSchema),
  })
  const { reset } = form
  const { formState: { errors } } = form

  const { mutateAsync, isPending } = useCreateLead()

  const onSubmit = async (data: AddLeadFormData) => {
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
      <input className="form-control mb-2" placeholder="Name" {...form.register("name")} />
      {errors.name && <span className="text-danger">{errors.name.message}</span>}

      <input className="form-control mb-2" placeholder="Email" {...form.register("contactInfo")} />
      {errors.contactInfo && <span className="text-danger">{errors.contactInfo.message}</span>}

      <input className="form-control mb-2" placeholder="Source" {...form.register("source")} />
      {errors.source && <span className="text-danger">{errors.source.message}</span>}

      <select className="form-select mb-2" {...form.register("status")}>
        <option value="">Select Status</option>
        <option value="NEW">NEW</option>
        <option value="CONTACTED">CONTACTED</option>
        <option value="CONVERTED">CONVERTED</option>
      </select>
      {errors.status && <span className="text-danger">{errors.status.message}</span>}

      <input type="number" className="form-control mb-2" placeholder="AssignedTo" {...form.register("assignedTo", { valueAsNumber: true })} />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button className="btn btn-primary d-block mt-2 float-end" disabled={isPending}>
        Save
      </button>
    </form>
  )
}

export default AddLeadForm
