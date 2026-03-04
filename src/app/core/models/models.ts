// User Model
export interface User {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  active: boolean;
  roles: UserRole[];
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  COMMERCIAL = 'COMMERCIAL'
}

// Customer Model
export interface Customer {
  id: number;
  companyName: string;
  industry?: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  type: CustomerType;
  status: CustomerStatus;
  notes?: string;
  assignedTo?: UserSimple;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export enum CustomerType {
  PROSPECT = 'PROSPECT',
  LEAD = 'LEAD',
  CUSTOMER = 'CUSTOMER',
  PARTNER = 'PARTNER'
}

export enum CustomerStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED'
}

// Contact Model
export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  mobilePhone?: string;
  position?: string;
  department?: string;
  isPrimary: boolean;
  notes?: string;
  customer: CustomerSimple;
  createdAt: string;
  updatedAt: string;
}

// Opportunity Model
export interface Opportunity {
  id: number;
  name: string;
  description?: string;
  amount?: number;
  currency: string;
  stage: OpportunityStage;
  probability: number;
  expectedCloseDate: string;
  actualCloseDate?: string;
  status: OpportunityStatus;
  notes?: string;
  customer: CustomerSimple;
  assignedTo?: UserSimple;
  createdAt: string;
  updatedAt: string;
}

export enum OpportunityStage {
  PROSPECTING = 'PROSPECTING',
  QUALIFICATION = 'QUALIFICATION',
  PROPOSAL = 'PROPOSAL',
  NEGOTIATION = 'NEGOTIATION',
  CLOSED_WON = 'CLOSED_WON',
  CLOSED_LOST = 'CLOSED_LOST'
}

export enum OpportunityStatus {
  OPEN = 'OPEN',
  WON = 'WON',
  LOST = 'LOST',
  ABANDONED = 'ABANDONED'
}

// Task Model
export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  completedAt?: string;
  isReminder: boolean;
  reminderDate?: string;
  assignedTo: UserSimple;
  customer?: CustomerSimple;
  createdAt: string;
  updatedAt: string;
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum TaskStatus {
  PENDING = 'PENDING',
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

// Interaction Model
export interface Interaction {
  id: number;
  type: InteractionType;
  subject: string;
  notes?: string;
  interactionDate: string;
  duration?: number;
  outcome?: InteractionOutcome;
  customer: CustomerSimple;
  user: UserSimple;
  createdAt: string;
  updatedAt: string;
}

export enum InteractionType {
  CALL = 'CALL',
  EMAIL = 'EMAIL',
  MEETING = 'MEETING',
  NOTE = 'NOTE',
  TASK = 'TASK',
  DEMO = 'DEMO',
  PRESENTATION = 'PRESENTATION'
}

export enum InteractionOutcome {
  SUCCESSFUL = 'SUCCESSFUL',
  FOLLOW_UP_REQUIRED = 'FOLLOW_UP_REQUIRED',
  NO_ANSWER = 'NO_ANSWER',
  NOT_INTERESTED = 'NOT_INTERESTED',
  INTERESTED = 'INTERESTED',
  SCHEDULED_MEETING = 'SCHEDULED_MEETING'
}

// Simplified Models
export interface UserSimple {
  id: number;
  username: string;
  firstName?: string;
  lastName?: string;
}

export interface CustomerSimple {
  id: number;
  companyName: string;
  type: CustomerType;
  status: CustomerStatus;
}

// Auth Models
export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface LoginResponse {
  token: string;
  type: string;
  userId: number;
  username: string;
  email: string;
  roles: UserRole[];
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
  pageInfo?: PageInfo;
}

export interface PageInfo {
  currentPage: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}
