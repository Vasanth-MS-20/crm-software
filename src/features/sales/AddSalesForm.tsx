import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addSalesSchema } from "./addSales.schema"
import { useCreateSale } from "./sales.api"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import { useEffect } from "react"

const AddSalesForm = ({ onSuccess, fixResetOnAdd }: { onSuccess: () => void, fixResetOnAdd?: boolean }) => {
  const form = useForm({
    resolver: zodResolver(addSalesSchema),
    defaultValues: {
      // customerId: 1,
      // amount: 0,
      // status: "PENDING",
      // date: "",
      // assignedTo: 1,
    },
  })
  const { reset } = form
  const { formState: { errors } } = form

  const user = useSelector((state: RootState) => state.auth.user)

  const { mutate, isPending } = useCreateSale()

  const submit = form.handleSubmit((data) => {
    mutate(data, {
      onSuccess: () => {
        reset()
        onSuccess()
      },
    })
  })

  useEffect(() => {
    if (fixResetOnAdd || !fixResetOnAdd) {
      reset()
    }
  }, [fixResetOnAdd, reset])

  return (
    <form onSubmit={submit}>

      <input type="number" placeholder="Customer Id" {...form.register("customerId", { valueAsNumber: true })} className="form-control mb-2" readOnly={!(user?.role === "ADMIN" ? true : false)} />
      {errors.customerId && <span className="text-danger">{errors.customerId.message}</span>}

      <input type="number" placeholder="Amount" {...form.register("amount", { valueAsNumber: true })} className="form-control mb-2" />
      {errors.amount && <span className="text-danger">{errors.amount.message}</span>}

      <select {...form.register("status")} className="form-select mb-2">
        <option value="">Select Status</option>
        <option value="WON">WON</option>
        <option value="LOST">LOST</option>
        <option value="PENDING">PENDING</option>
        <option value="NEGOTIATION">	NEGOTIATION</option>
      </select>
      {errors.status && <span className="text-danger">{errors.status.message}</span>}

      <input type="date" {...form.register("date")} className="form-control mb-2" />
      {errors.date && <span className="text-danger">{errors.date.message}</span>}

      <input type="number" placeholder="Assigned To" {...form.register("assignedTo", { valueAsNumber: true })} className="form-control mb-2" />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button className="btn btn-primary d-block mt-2 float-end" disabled={isPending}>
        Add Sale
      </button>
    </form>
  )
}

export default AddSalesForm
