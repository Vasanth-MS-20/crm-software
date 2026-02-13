import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateLeadSchema, type UpdateLeadFormData } from "./updateLead.schema"
import { useUpdateLead } from "./leads.api"
import type { Lead } from "./lead.types"

type Props = {
  lead: Lead
  onSuccess: () => void
}

const UpdateLeadForm = ({ lead, onSuccess }: Props) => {
  const form = useForm<UpdateLeadFormData>({
    resolver: zodResolver(updateLeadSchema),
    defaultValues: lead,
  })
  const { reset } = form
  const { formState: { errors } } = form

  const { mutateAsync, isPending } = useUpdateLead()

  useEffect(() => {
    if (lead) {
      reset(lead)
    }
  }, [lead, reset])

  const onSubmit = async (data: UpdateLeadFormData) => {
    await mutateAsync({ id: lead.id, ...data })
    onSuccess()
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input className="form-control mb-2" {...form.register("name")} />
      {errors.name && <span className="text-danger">{errors.name.message}</span>}

      <input className="form-control mb-2" {...form.register("contactInfo")} />
      {errors.contactInfo && <span className="text-danger">{errors.contactInfo.message}</span>}

      <input className="form-control mb-2" {...form.register("source")} />
      {errors.source && <span className="text-danger">{errors.source.message}</span>}

      <select className="form-select mb-2" {...form.register("status")}>
        <option value="NEW">NEW</option>
        <option value="QUALIFIED">QUALIFIED</option>
        <option value="CONTACTED">CONTACTED</option>
        <option value="CONVERTED">CONVERTED</option>
      </select>
      {errors.status && <span className="text-danger">{errors.status.message}</span>}

      <input
        type="number"
        className="form-control mb-2"
        {...form.register("assignedTo", { valueAsNumber: true })}
      />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button className="btn btn-warning d-block mt-2 float-end" disabled={isPending}>
        Update
      </button>
    </form>
  )
}

export default UpdateLeadForm
