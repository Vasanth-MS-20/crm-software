
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addUserSchema,editUserSchema, type AddUserFormValues, type EditUserFormValues, type UserFormValues } from "./user.schema"
import { useCreateUser, useUpdateUser } from "@/features/users/users.api"
import type { User } from "./user.types"
import React, { useEffect } from "react"

type UserFormProps = { 
  selectedUser?: User | undefined, 
  type: "add" | "edit", 
  closeModalOnSuccess?: () => void, 
  fixResetOnAdd?: boolean
}
const UserForm = ({selectedUser, type, closeModalOnSuccess, fixResetOnAdd }: UserFormProps) => {

  // console.log(selectedUser);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<UserFormValues>({
    resolver: zodResolver( type=== 'add' ? addUserSchema : editUserSchema),
     defaultValues: type === "edit" ? {
      fullName: selectedUser?.fullName,
      email: selectedUser?.email,
      role: selectedUser?.role,
      clerkUserId: "",
    } : undefined,
  })

  const createUser = useCreateUser()
  const updateUser = useUpdateUser()

  const onSubmit = (data: AddUserFormValues | EditUserFormValues) => {
    if(type === 'add') {
        const createData = {
          ...data as AddUserFormValues,
          permissions: [],
          createdAt: new Date().toISOString(),
        }
        createUser.mutate(createData, {
          onSuccess: ()=> {
            closeModalOnSuccess?.()
            reset()
        }})
    }

    if(type === 'edit') {
        const updateData = {
            id: selectedUser?.id,
            clerkUserId: selectedUser?.clerkUserId,
            ...data,
            permissions: [],
            createdAt: new Date().toISOString(),
        } as User
        updateUser.mutate({
          id: selectedUser?.id as number,
          userData: updateData
        }, {
          onSuccess: ()=> {
            closeModalOnSuccess?.()
            reset()
        }})
    }
  }

  useEffect(() => {
    if (selectedUser) {
      reset(selectedUser)
    }
  }, [selectedUser, reset])

  useEffect(() => {
    if (type === "add") {
      if (fixResetOnAdd || !fixResetOnAdd) {
        reset()
      }
    }
  }, [fixResetOnAdd, type, reset])


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {type === 'add' && <input {...register("clerkUserId")} placeholder="ClerkId of the User" className="form-control mb-2" />}
      {(type=== 'add' && errors.clerkUserId ) && <span className="text-danger">{errors.clerkUserId.message}</span>}
      
      <input {...register("fullName")} placeholder="Full Name" className="form-control mb-2" />
      {errors.fullName && <span className="text-danger">{errors.fullName.message}</span>}

      <input {...register("email")} placeholder="Email" className="form-control mb-2" />
      {errors.email && <span className="text-danger">{errors.email.message}</span>}

      <select {...register("role")} className="form-select mb-4">
        {(type === 'add') && <option value="">Select Role</option>}
        <option value="SALES">Sales</option>
        <option value="MANAGER">Manager</option>
        <option value="ADMIN">Admin</option>
      </select>
      {errors.role && <span className="text-danger">{errors.role.message}</span>}

      <button className="btn btn-sm btn-success float-end" type="submit">{type === 'add' ? 'Create' : 'Update'}</button>
    </form>
  )
}

export default React.memo(UserForm)
