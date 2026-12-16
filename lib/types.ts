export type Project = {
  id: string;
  user_id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "archived";
  health: number;
  created_at: string;
};

export type Metric = {
  id: string;
  day: string;
  events: number;
};

export type ActivityItem = {
  id: string;
  message: string;
  kind: "deploy" | "auth" | "db" | "info" | "alert";
  created_at: string;
};
