import type { ReactNode } from "react";

export type Purpose =
  | "sales_prospect"
  | "risk_review"
  | "policy_review"
  | "company_profiling";

export type CustomerStatus =
  | "all"
  | "active"
  | "prospect"
  | "active_and_prospect";

export type PackageOutputId =
  | "active_customer_policy_depth"
  | "prospect_policy_depth"
  | "company_profiling"
  | "map_view"
  | "linkage_board_members"
  | "flood_risk_detail"
  | "full_policy_table"
  | "excel_export";

export type RequestStatus =
  | "draft"
  | "pending_admin_review"
  | "approved"
  | "rejected";

export type ToastType = "success" | "error" | "info";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export type ProvinceOption = SelectOption<string>;

export interface OutputOption {
  id: PackageOutputId;
  label: string;
  helper: string;
  defaultChecked: boolean;
  sensitive: boolean;
}

export type RequestedOutputs = Record<PackageOutputId, boolean>;

export interface PackageRequestFormValues {
  requestTitle: string;
  purpose: Purpose;
  provinces: string[];
  companySearchText: string;
  taxId: string;
  businessType: string;
  customerStatus: CustomerStatus;
  contact: string;
  note: string;
  outputs: RequestedOutputs;
}

export interface PackageRequestScope {
  provinces: string[];
  districts: string[];
  tax_ids: string[];
  company_search_text: string;
  business_type: string[];
  customer_status: CustomerStatus;
}

export interface PackageRequestPayload {
  request_title: string;
  purpose: Purpose;
  contact: string;
  scope: PackageRequestScope;
  requested_outputs: RequestedOutputs;
  note: string;
}

export interface PackageRequestData {
  request_id: string;
  status: RequestStatus;
  payload: PackageRequestPayload;
}

export interface PackageRequestMeta {
  submitted_at: string;
}

export interface ApiResponse<TData, TMeta = Record<string, unknown>> {
  success: boolean;
  message: string;
  data: TData;
  meta: TMeta;
  errors: string[];
}

export type PackageRequestResponse = ApiResponse<
  PackageRequestData,
  PackageRequestMeta
>;

export interface PackageRequestUiState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
  showPayload: boolean;
}

export interface PackageRequestState {
  form: PackageRequestFormValues;
  ui: PackageRequestUiState;
}

export interface SetFormOptions {
  renderView?: boolean;
}

export interface CustomSelectProps<T extends string = string> {
  label: string;
  name: string;
  value: T;
  options: SelectOption<T>[];
  required?: boolean;
  helper?: string;
  searchable?: boolean;
  placeholder?: string;
}

export interface InputFieldProps {
  label: string;
  name: keyof PackageRequestFormValues;
  value: string;
  placeholder?: string;
  required?: boolean;
  helper?: string;
  type?: "text" | "email" | "tel" | "number";
}

export interface TextareaFieldProps {
  label: string;
  name: keyof PackageRequestFormValues;
  value: string;
  placeholder?: string;
  helper?: string;
}

export interface SectionCardProps {
  title: string;
  description: string;
  iconName: string;
  children: ReactNode;
  badge?: ReactNode;
}