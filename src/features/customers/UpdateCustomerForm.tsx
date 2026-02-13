import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  updateCustomerSchema,
  type UpdateCustomerInput,
} from "./updateCustomer.schema"
import { useUpdateCustomer } from "./customers.api"
import type { Customer } from "./customer.types"

type Props = {
  customer: Customer
  onSuccess: () => void
}

const UpdateCustomerForm = ({ customer, onSuccess }: Props) => {
  const { mutateAsync, isPending } = useUpdateCustomer()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateCustomerInput>({
    resolver: zodResolver(updateCustomerSchema),
    defaultValues: customer,
  })

  // Reset form every time modal opens
  useEffect(() => {
    reset(customer)
  }, [customer, reset])

  const onSubmit = async (data: UpdateCustomerInput) => {
    await mutateAsync(data)
    reset()
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} className="form-control mb-2" />
      {errors.name && <span className="text-danger">{errors.name.message}</span>}

      <input {...register("email")} className="form-control mb-2" />
      {errors.email && <span className="text-danger">{errors.email.message}</span>}

      <input {...register("phone")} className="form-control mb-2" />
      {errors.phone && <span className="text-danger">{errors.phone.message}</span>}

      <input {...register("company")} className="form-control mb-2" />
      {errors.company && <span className="text-danger">{errors.company.message}</span>}

      <input {...register("address")} className="form-control mb-2" />
      {errors.address && <span className="text-danger">{errors.address.message}</span>}

      <textarea {...register("notes")} className="form-control mb-2" />
      {errors.notes && <span className="text-danger">{errors.notes.message}</span>}

      <input
        type="number"
        {...register("assignedTo", { valueAsNumber: true })}
        className="form-control mb-3"
      />
      {errors.assignedTo && <span className="text-danger">{errors.assignedTo.message}</span>}

      <button disabled={isPending} className="btn btn-warning d-block mt-2 float-end">
        Update Customer
      </button>
    </form>
  )
}

export default UpdateCustomerForm
