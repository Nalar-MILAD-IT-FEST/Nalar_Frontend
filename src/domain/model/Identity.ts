export type SchoolRole = 'school_admin' | 'teacher' | 'student'

export interface SchoolMembership {
  readonly role: SchoolRole
  readonly schoolId: string
  readonly schoolName: string
  readonly className?: string | null
}

export interface Identity {
  readonly userId: string
  readonly fullName: string
  /** The caller's own contact email; absent when the account has none. */
  readonly email?: string | null
  readonly memberships: readonly SchoolMembership[]
  readonly isPlatformAdmin: boolean
}
