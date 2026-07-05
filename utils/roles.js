const allowedRoles = ['user', 'admin'];

export const isValidRole = (role) => allowedRoles.includes(role);
export const getDefaultRole = () => 'user';

export const isUser = (role) => role === 'user';
export const isAdmin = (role) => role === 'admin';

export default allowedRoles;
