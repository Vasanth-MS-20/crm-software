import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateSalesSchema } from "./updateSales.schema"
import { useUpdateSale } from "./sales.api"
import type { Sale } from "./sales.types"
import { useEffect } from "react"

type Props = {
  sale: Sale
  onSuccess: () => void
}

const UpdateSalesForm = ({ sale, onSuccess }: Props) => {
  const form = useForm({
    resolver: zodResolver(updateSalesSchema),
    defaultValues: sale,
  })
  const { reset } = form
  const { formState: { errors } } = form

  const { mutate, isPending } = useUpdateSale()

  const submit = form.handleSubmit((data) => {
    mutate(data, {
      onSuccess: () => {
        reset(data)
        onSuccess()
      },
    })
  })

  useEffect(() => {
    if (sale) {
      reset(sale)
    }
  }, [sale, reset])

  return (
    <form onSubmit={submit}>

      <input
        type="number"
        className="form-control mb-2"
        {...form.register("id", { valueAsNumber: true })}
        readOnly
      />

      <input
        type="number"
        className="form-control mb-2"
        {...form.register("amount", { valueAsNumber: true })}
      />
      {errors.amount && <span className="text-danger">{errors.amount.message}</span>}

      <select {...form.register("status")} className="form-select mb-2">
        <option value="WON">WON</option>
        <option value="LOST">LOST</option>
        <option value="PENDING">PENDING</option>
        <option value="	NEGOTIATION">	NEGOTIATION</option>
      </select>
      {errors.status && <span className="text-danger">{errors.status.message}</span>}

      <input type="date" {...form.register("date")} className="form-control mb-2" />
      {errors.date && <span className="text-danger">{errors.date.message}</span>}

      <input
        type="number"
        className="form-control mb-2"
        {...form.register("assignedTo", { valueAsNumber: true })}
      />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button className="btn btn-primary d-block mt-2 float-end" disabled={isPending}>
        Update Sale
      </button>
    </form>
  )
}

export default UpdateSalesForm
