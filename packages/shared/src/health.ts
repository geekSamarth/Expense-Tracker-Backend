export interface HealthStatus {
  status: "up";
  database: "up";
  uptimeSeconds: number;
  timestamp: string;
}
