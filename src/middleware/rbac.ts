import { Request, Response, NextFunction } from 'express';

interface User {
  id: string;
  role: string;
  permissions: string[];
}

const rolesPermissions: { [key: string]: string[] } = {
  admin: ['create_crm', 'edit_crm', 'delete_crm', 'manage_users', 'view_reports'],
  user: ['view_crm', 'submit_review', 'bookmark_crm'],
};

export const checkRole = (requiredRole: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User;
    if (!user || user.role !== requiredRole) {
      return res.status(403).json({ message: 'Access Denied' });
    }
    next();
  };
};

export const checkPermission = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User;
    const userPermissions = rolesPermissions[user.role] || [];
    if (!userPermissions.includes(requiredPermission)) {
      return res.status(403).json({ message: 'Permission Denied' });
    }
    next();
  };
};