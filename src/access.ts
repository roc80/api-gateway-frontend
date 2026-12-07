/**
 * @see https://umijs.org/docs/max/access#access
 * */
export default function access(
  initialState: { currentUser?: API.UserRolePermissionDto } | undefined,
) {
  const { currentUser } = initialState ?? {};
  return {
    canAdmin:
      currentUser?.roles?.some(
        (role) => role.code?.toLowerCase() === 'admin',
      ) ?? false,
  };
}
