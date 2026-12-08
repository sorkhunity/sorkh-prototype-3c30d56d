export type ItemStatus = "active" | "pending" | "completed" | "archived";
export type ItemPriority = "high" | "medium" | "low";

export interface ItemRecord {
  id: string;
  title: string;
  description: string;
  category: string;
  status: ItemStatus;
  priority: ItemPriority;
  assignee: string;
  budget: number; // in Toman
  deadline: string;
  progress: number; // 0 - 100
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuditEvent {
  id: string;
  entity_id: string;
  action: "create" | "update" | "status_change" | "delete";
  description: string;
  actor_name: string;
  created_at?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: "owner" | "admin" | "member";
  email: string;
  avatar: string;
}

export interface ChecklistStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}
