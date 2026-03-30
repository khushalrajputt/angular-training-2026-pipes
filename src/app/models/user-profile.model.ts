export interface UserProfile {
  readonly id: number;
  readonly fullName: string;
  readonly email: string;
  readonly joinedAt: Date;
  readonly monthlySalary: number;
  readonly completionRate: number; // 0..1
  readonly bio: string;
}

