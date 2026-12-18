export interface Student {
  id?: number;
  fio: string;
  phone?: string;
  group?: { id: number; name: string };
  groupId?: number;
  user?: { id: number; username: string; email: string; role: string };
}