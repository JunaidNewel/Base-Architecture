// ---------------------------
// 1. User Module
// ---------------------------

import { ChangeEvent } from "react";

export interface UserMasterFilterSection {
  employee_id: number;
  username: string;
  designation: string;
  department: string;
  email: string;
}

export interface SearchUserParams {
  first_name?: string;
  last_name?: string;
  email_id?: string;
  is_active?: number;
  department?: string;
  title?: string;
  user_code?: string;
}

export interface UpdateUserData {
  user_code?: string;
  first_name?: string;
  last_name?: string;
  email_id?: string;
  title?: string;
  department?: string;
  is_active?: number;
  modified_by: string;
  password?: string; // Optional for updates
}

export interface UserData {
  user_id: number;
  user_code: string;
  first_name: string;
  last_name: string;
  email_id: string;
  password: string;
  title: string;
  department: string;
  is_active: number;
  created_by: string;
  created_date: string;
  modified_by: string;
  modified_date: string;
}

export interface UserDropdownOption {
  user_id: number;
  full_name: string; // "FirstName LastName"
  user_code: string;
  email_id: string;
  first_name: string;
  last_name: string;
}

// ---------------------------
// 2. Role Module
// ---------------------------

export interface RoleItem {
  id: number;
  role_name: string;
  role_desc: string;
  is_active: number;
  created_by: string;
  created_date: string;
  modified_by?: string;
  modified_date?: string;
}

export interface RoleDto {
  id: number;
  name: string;
}

export interface CreateRoleDto {
  id?: string;
  role_name: string;
  role_desc: string;
  is_active: number;
  created_by: string;
  created_date?: Date;
  modified_by?: string;
  modified_date?: Date;
}

export interface RoleFilters {
  role_name?: string;
  role_desc?: string;
}

export interface RoleDetails {
  id: number;
  role_name: string;
  role_desc: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateRoleData {
  role_name: string;
  role_desc?: string;
}

export interface UpdateRoleData {
  role_name?: string;
  role_desc?: string;
}

export interface RoleDropdownOption {
  id: number;
  role_id: number;
  role_name: string;
  role_desc: string;
}

// ---------------------------
// 3. Menu
// ---------------------------

export interface MenuDto {
  id: number;
  title: string;
  url?: string;
  icon?: string;
  parent_id?: number | null;
  group: string;
  display_order?: number;
  is_active?: boolean;
  children?: MenuDto[];
}

// ---------------------------
// 4. User Role Mapping
// ---------------------------

export interface AssignedRole {
  id: string; // user_role_mapping PK ID (string)
  user_id: number;
  role_id: number;
  role_name: string;
  role_desc?: string;
  is_active: number;
}

export interface UserRoleMappingItem {
  id: string;
  user_id: number;
  role_id: number;
  is_active: number;
  created_by: string;
  created_date: string;
  modified_by?: string;
  modified_date?: string;
}

export interface CreateUserRoleMappingData {
  user_id: number;
  role_id: number;
  is_active?: number;
  created_by?: string;
}

export interface UpdateUserRoleMappingData {
  user_id?: number;
  role_id?: number;
  is_active?: number;
  modified_by?: string;
}

export interface CreateMultipleUserRoleMappingData {
  user_id: number;
  role_ids: number[];
  is_active?: number;
  created_by: string;
}

export interface SearchUserRoleMappingParams {
  user_id?: number;
  role_id?: number;
  is_active?: number;
  username?: string;
  role_name?: string;
}

export interface UserRoleMappingData {
  id: number;
  user_id: number;
  role_id: number;
  is_active: number;
  created_by?: string;
  created_date: string;
  modified_by?: string;
  modified_date?: string;
  username?: string;
  role_name?: string;
}

// ---------------------------
// 5. Role Menu Mapping
// ---------------------------

export interface RoleMenuMapping {
  roleId: number;
  menuIds: number[];
}

export interface RoleMenuResponse {
  roleId: number;
  menus: MenuDto[];
}

// ---------------------------
// User Journey
// ---------------------------

export interface CreateUserJourneyDto {
  activity: string;
  module_name: string;
  physical_ip: string;
  logical_ip: string;
  http_header: string;
  http_url: string;
  browser: string;
  browser_version: string;
  device_type: string;
  os: string;
  os_version: string;
  user_id: number;
  table_name: string;
  table_id: number;
  admin: number;
}

export interface UserFilter {
  selected_sbus: any;
  selected_lobs: any;
  role: any;
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  role_id?: number;
  assigned_businesses?: string[];
}

export interface CreateUserPayload {
  first_name: string;
  last_name: string;
  email_id: string;
  password?: string;
  is_active: number;
  created_by: string;
  created_date: string;
  modified_by: string;
  modified_date: string;
  lob_ids?: number[];
  sbu_ids?: number[];
  role_ids?: number[];
}

// Masters

export interface TabData {
  id: number;
  label: string;
}

export interface DataItem {
  id: number;
  name: string;
  edit?: boolean;
  delete?: boolean;
}

export interface TabData {
  id: number;
  label: string;
}

export interface UpdateUserModalProps {
  open: boolean;
  onClose: () => void;
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
  onUpdate: () => void;
}

export interface Inputs {
  type: 'text' | 'file' | 'select',
  label: string;
  value: string,
  onChange?: (val: any) => void;
  options?: { label: string; value: string }[];
}
export interface Buttons {
  variant: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" |
  "outlineBlue" | "outlineRed" | "outlineIndigo" | "selectedTab" | "sectionBannerPrimary";
  label: string,
  onClick: () => void,
  className?: string,
}





// ---------------------------
// 6. Access Rights
// ---------------------------



/**`
 * Interface for basic role data.
 */
// export interface RoleData {
//   role_id: number;
//   role_name: string;
//   role_desc: string;
// }

export interface RoleData {
  id: number;          // ✅ rename from role_id → id
  role_name: string;
  role_desc: string;
}



export interface AccessRightRecord {
  role_id: number;
  menu_id: number;
  group: string;
  title: string;
  read_only: 0 | 1;
  add_preview: 0 | 1;
  edit_save: 0 | 1;
  delete_export: 0 | 1;
  execute_print: 0 | 1;
}

export interface AccessRightUpdateDto {
  menu_id?: number;
  read_only?: 0 | 1;
  add_preview?: 0 | 1;
  edit_save?: 0 | 1;
  delete_export?: 0 | 1;
  execute_print?: 0 | 1;
  modified_by?: string;
}


