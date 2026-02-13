type RecordWithOwner = {
  assignedTo?: number;
};

type User = {
  id: number;
  role: "ADMIN" | "MANAGER" | "SALES";
  permissions: string[];
};

export function can(
  user: User,
  action: string,
  record?: RecordWithOwner,
): boolean {
  const serverState = action.split(":")[0];
  const actionType = action.split(":")[1];

  if (!user) return false;

  if (user.role === "ADMIN") return true;

  // allowed all permissions
  if (user.permissions.includes(`${serverState}:manage`)) {
    return true;
  }

  // OWN create permission
  if(actionType === 'create') {
    if (
      (user.permissions.includes(`${serverState}:create`) ||
      user.permissions.includes(`${serverState}:create:own`))
    ) {
      return true;
    }
  }

  // OWN read permission
  if(actionType === 'read') {
    if (
      user.permissions.includes(`${action}:read:own`) &&
      record &&
      record.assignedTo === user.id
    ) {
      return true;
    }
  }

  // OWN update permission
  if(actionType === 'update') {
    if (
      (user.permissions.includes(`${serverState}:update`) ||
      user.permissions.includes(`${serverState}:update:own`)) &&
      record &&
      record.assignedTo === user.id
    ) {
      return true;
    }
  }

  // OWN delete permission
  if(actionType === 'delete') {
    if (
      user.permissions.includes(`${serverState}:delete:own`) &&
      record &&
      record.assignedTo === user.id
    ) {
      return true;
    }
  }

  return false;
}
