import type { LocationCategory, VerificationStatus } from "../lib/constants";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Timestamp = string;
export type UUID = string;

export type LocationSourceKind = "comunitario" | "oficial" | "aliado";
export type ConfirmationOutcome =
  | "activo"
  | "cerrado"
  | "informacion_incorrecta"
  | "en_disputa";
export type ReportReason =
  | "informacion_incorrecta"
  | "cerrado"
  | "duplicado"
  | "riesgo_seguridad"
  | "datos_sensibles"
  | "otro";
export type ReportStatus =
  | "pendiente"
  | "en_revision"
  | "resuelto"
  | "rechazado";
export type CommentModerationStatus =
  | "pendiente"
  | "publicado"
  | "oculto"
  | "rechazado";
export type OfficialLinkSourceKind =
  | "gobierno"
  | "organizacion_humanitaria"
  | "fundacion"
  | "medio_oficial"
  | "otro";

export type Location = {
  id: UUID;
  title: string;
  category: LocationCategory;
  verification_status: VerificationStatus;
  source_kind: LocationSourceKind;
  description: string | null;
  address_text: string;
  department: string;
  municipality: string;
  neighborhood: string | null;
  latitude: number | null;
  longitude: number | null;
  schedule: string | null;
  needs: string[];
  public_contact: string | null;
  confirmation_count: number;
  last_confirmed_at: Timestamp | null;
  created_by_user_id: UUID | null;
  created_at: Timestamp;
  updated_at: Timestamp;
  closed_at: Timestamp | null;
};

export type LocationInsert = {
  id?: UUID;
  title: string;
  category: LocationCategory;
  verification_status?: VerificationStatus;
  source_kind?: LocationSourceKind;
  description?: string | null;
  address_text: string;
  department: string;
  municipality: string;
  neighborhood?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  schedule?: string | null;
  needs?: string[];
  public_contact?: string | null;
  confirmation_count?: number;
  last_confirmed_at?: Timestamp | null;
  created_by_user_id?: UUID | null;
  created_at?: Timestamp;
  updated_at?: Timestamp;
  closed_at?: Timestamp | null;
};

export type LocationUpdate = Partial<LocationInsert>;

export type LocationWithDisplayStatus = Location & {
  display_verification_status: VerificationStatus;
  is_stale: boolean;
  stale_after: Timestamp;
};

export type Confirmation = {
  id: UUID;
  location_id: UUID;
  outcome: ConfirmationOutcome;
  notes: string | null;
  created_by_user_id: UUID | null;
  confirmed_at: Timestamp;
  created_at: Timestamp;
};

export type ConfirmationInsert = {
  id?: UUID;
  location_id: UUID;
  outcome?: ConfirmationOutcome;
  notes?: string | null;
  created_by_user_id?: UUID | null;
  confirmed_at?: Timestamp;
  created_at?: Timestamp;
};

export type ConfirmationUpdate = Partial<ConfirmationInsert>;

export type Report = {
  id: UUID;
  location_id: UUID;
  reason: ReportReason;
  status: ReportStatus;
  details: string | null;
  created_by_user_id: UUID | null;
  reviewed_by_user_id: UUID | null;
  reviewed_at: Timestamp | null;
  created_at: Timestamp;
};

export type ReportInsert = {
  id?: UUID;
  location_id: UUID;
  reason: ReportReason;
  status?: ReportStatus;
  details?: string | null;
  created_by_user_id?: UUID | null;
  reviewed_by_user_id?: UUID | null;
  reviewed_at?: Timestamp | null;
  created_at?: Timestamp;
};

export type ReportUpdate = Partial<ReportInsert>;

export type Comment = {
  id: UUID;
  location_id: UUID;
  body: string;
  moderation_status: CommentModerationStatus;
  created_by_user_id: UUID | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type CommentInsert = {
  id?: UUID;
  location_id: UUID;
  body: string;
  moderation_status?: CommentModerationStatus;
  created_by_user_id?: UUID | null;
  created_at?: Timestamp;
  updated_at?: Timestamp;
};

export type CommentUpdate = Partial<CommentInsert>;

export type OfficialLink = {
  id: UUID;
  location_id: UUID;
  title: string;
  url: string;
  source_kind: OfficialLinkSourceKind;
  organization_name: string | null;
  verified_at: Timestamp;
  created_by_user_id: UUID | null;
  created_at: Timestamp;
};

export type OfficialLinkInsert = {
  id?: UUID;
  location_id: UUID;
  title: string;
  url: string;
  source_kind: OfficialLinkSourceKind;
  organization_name?: string | null;
  verified_at?: Timestamp;
  created_by_user_id?: UUID | null;
  created_at?: Timestamp;
};

export type OfficialLinkUpdate = Partial<OfficialLinkInsert>;

export type AuditLog = {
  id: UUID;
  table_name: string;
  record_id: UUID;
  action: "insert" | "update" | "delete";
  actor_id: UUID | null;
  old_data: Json | null;
  new_data: Json | null;
  metadata: Json;
  created_at: Timestamp;
};

export type AuditLogInsert = {
  id?: UUID;
  table_name: string;
  record_id: UUID;
  action: "insert" | "update" | "delete";
  actor_id?: UUID | null;
  old_data?: Json | null;
  new_data?: Json | null;
  metadata?: Json;
  created_at?: Timestamp;
};

export type AuditLogUpdate = Partial<AuditLogInsert>;

export type Database = {
  public: {
    Tables: {
      locations: {
        Row: Location;
        Insert: LocationInsert;
        Update: LocationUpdate;
        Relationships: [];
      };
      confirmations: {
        Row: Confirmation;
        Insert: ConfirmationInsert;
        Update: ConfirmationUpdate;
        Relationships: [];
      };
      reports: {
        Row: Report;
        Insert: ReportInsert;
        Update: ReportUpdate;
        Relationships: [];
      };
      comments: {
        Row: Comment;
        Insert: CommentInsert;
        Update: CommentUpdate;
        Relationships: [];
      };
      official_links: {
        Row: OfficialLink;
        Insert: OfficialLinkInsert;
        Update: OfficialLinkUpdate;
        Relationships: [];
      };
      audit_logs: {
        Row: AuditLog;
        Insert: AuditLogInsert;
        Update: AuditLogUpdate;
        Relationships: [];
      };
    };
    Views: {
      locations_with_display_status: {
        Row: LocationWithDisplayStatus;
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: {
      location_category: LocationCategory;
      verification_status: VerificationStatus;
      location_source_kind: LocationSourceKind;
      confirmation_outcome: ConfirmationOutcome;
      report_reason: ReportReason;
      report_status: ReportStatus;
      comment_moderation_status: CommentModerationStatus;
      official_link_source_kind: OfficialLinkSourceKind;
    };
    CompositeTypes: Record<string, never>;
  };
};
