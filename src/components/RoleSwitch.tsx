interface RoleSwitchProps {
  roles: string[];
  userRole: string;
  children: React.ReactNode;
}

export function RoleSwitch({ roles, userRole, children }: RoleSwitchProps) {
  if (roles.includes(userRole)) {
    return <>{children}</>;
  }
  return null;
}
