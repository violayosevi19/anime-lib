export type Role = 'user' | 'admin'

export interface SessionPayload {
  sub: string
  role: Role
}
