import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addCustomerSchema, type AddCustomerInput } from "./addCustomer.schema"
import { useCreateCustomer } from "./customers.api"
import { useEffect } from "react"

type Props = {
  onSuccess: () => void
  fixResetOnAdd?: boolean
}

const AddCustomerForm = ({ onSuccess, fixResetOnAdd }: Props) => {
  const { mutateAsync, isPending } = useCreateCustomer()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddCustomerInput>({
    resolver: zodResolver(addCustomerSchema),
  })

  const onSubmit = async (data: AddCustomerInput) => {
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
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} className="form-control mb-2" placeholder="Name" />
      {errors.name && <span className="text-danger">{errors.name.message}</span>}

      <input {...register("email")} className="form-control mb-2" placeholder="Email" />
      {errors.email && <span className="text-danger">{errors.email.message}</span>}

      <input {...register("phone")} className="form-control mb-2" placeholder="Phone" />
      {errors.phone && <span className="text-danger">{errors.phone.message}</span>}
      
      <input {...register("company")} className="form-control mb-2" placeholder="Company" />
      {errors.company && <span className="text-danger">{errors.company.message}</span>}

      <input {...register("address")} className="form-control mb-2" placeholder="Address" />
      {errors.address && <span className="text-danger">{errors.address.message}</span>}

      <textarea {...register("notes")} className="form-control mb-2" placeholder="Notes" />
      {errors.notes && <span className="text-danger">{errors.notes.message}</span>}

      <input type="number" {...register("assignedTo", { valueAsNumber: true })} className="form-control mb-3" placeholder="Assigned To (User ID)" />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button disabled={isPending} type="submit" className="btn btn-success d-block mt-2 float-end">
        Add Customer
      </button>
    </form>
  )
}

export default AddCustomerForm
