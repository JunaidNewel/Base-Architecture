import Cookies from "js-cookie";
import {
  RoleDetails,
  CreateRoleData,
  UpdateRoleData,
  RoleFilters,
  UserData,
  UpdateUserData,
  SearchUserParams,
  UserDropdownOption,
  RoleDropdownOption,
  CreateUserRoleMappingData,
  UpdateUserRoleMappingData,
  UserRoleMappingData,
  MenuDto,
  RoleDto,
  UserFilter,
  CreateUserPayload,
  CreateUserJourneyDto,
} from "../Utils/Interface";

// 🔹 Auth utils
export const logoutUser = () => {
  Cookies.remove("token"); // ✅ remove cookie
  window.location.href = "/login"; // redirect to login
};

export const getToken = (): string | null => {
  return Cookies.get("token") || null; // ✅ read from cookie
};

export class APIError extends Error {
  status: number;
  statusText: string;
  data?: any;

  constructor(status: number, statusText: string, data?: any) {
    super(`${status} ${statusText}`);
    this.name = "APIError";
    this.status = status;
    this.statusText = statusText;
    this.data = data;
  }

  get message(): string {
    switch (this.status) {
      case 401:
        return "You need to sign in to access this resource.";
      case 403:
        return "You do not have permission to access this resource.";
      case 404:
        return "The requested resource was not found.";
      case 422:
        return "The provided data is invalid.";
      case 500:
        return "An unexpected error occurred. Please try again later.";
      default:
        return (
          this.statusText || "An error occurred while processing your request."
        );
    }
  }

  get isAuthError(): boolean {
    return this.status === 401 || this.status === 403;
  }
}

// 🔹 Generic API caller
  export async function apiCall<T>(
    endpoint: string,
    method = "GET",
    body?: any
  ): Promise<T> {
    const token = getToken();
    if (!token) {
      logoutUser();
      throw new APIError(401, "Unauthorized", {message: "User not logged in"});
    }

    try {
      const headers: Record<string, string> = {
        Authorization: `Bearer ${token}`,
      };

      // Only set JSON content-type if body is NOT FormData
      let payload: BodyInit | undefined = undefined;
      if (body) {
        if (body instanceof FormData) {
          payload = body; // send as is
        } else {
          headers["Content-Type"] = "application/json";
          payload = JSON.stringify(body);
        }
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_SERVER}${endpoint}`,
        {
          method,
          headers,
          body: payload,
        }
      );

      if (!res.ok) {
        let errorData;
        try {
          errorData = await res.json();
        } catch {
          errorData = {message: res.statusText};
        }

        const apiError = new APIError(res.status, res.statusText, errorData);

        if (apiError.isAuthError) {
          console.warn(`[apiCall] Auth error: ${apiError.message}`);
          logoutUser();
        }

        throw apiError;
      }

      return res.json();
    } catch (error) {
      if (error instanceof APIError) throw error;

      throw new APIError(500, "Network Error", {
        message:
          error instanceof Error
            ? error.message
            : "Failed to connect to the server",
      });
    }
  }

export async function createErrorLog(data: {
  error: any;
  payload?: any;
  httpMethod?: string;
  endpoint?: string;
  errorContext?: any;
}): Promise<{ message: string }> {
  return apiCall<{ message: string }>("/error-log", "POST", data);
}

// ------------------- ROLE APIs -------------------

export async function getAllRoles(): Promise<RoleDetails[]> {
  const response = await apiCall<{ message: string; data: RoleDetails[] }>(
    "/role-master",
    "GET"
  );
  return response.data;
}

export async function getRoleDetails(filters?: RoleFilters) {
  const query = filters
    ? `?${new URLSearchParams(Object.entries(filters).filter(([_, v]) => v)).toString()}`
    : "";
  return apiCall(`/role-master/search${query}`, "GET");
}

export async function getRoleById(id: string): Promise<RoleDetails> {
  const response = await apiCall<{ message: string; data: RoleDetails }>(
    `/role-master/${id}`,
    "GET"
  );
  return response.data;
}

export async function createRole(data: CreateRoleData) {
  return apiCall<{ id: number; message: string }>("/role-master", "POST", data);
}

export async function updateRole(id: string, data: UpdateRoleData) {
  return apiCall<{ message: string; data: RoleDetails }>(
    `/role-master/${id}`,
    "PUT",
    data
  );
}

// ------------------- USER APIs -------------------

export async function createUser(data: CreateUserPayload) {
  return apiCall<{ id: number; message: string }>("/users/create", "POST", data);
}

export async function getMasterUserDetail(searchParams?: SearchUserParams) {
  const queryString = searchParams
    ? new URLSearchParams(
      Object.entries(searchParams).filter(([_, v]) => v)
    ).toString()
    : "";
  const endpoint = queryString
    ? `/users/search?${queryString}`
    : "/users/search";
  return apiCall<{ message: string; data: UserData[]; count: number }>(
    endpoint,
    "GET"
  );
}

export async function getUserById(id: number) {
  return apiCall<{ message: string; data: UserFilter | null }>(
    `/users/${id}`,
    "GET"
  );
}

export async function updateUserDetail(id: number, data: UpdateUserData) {
  return apiCall<{ message: string; data: UserData }>(
    `/users/update/${id}`,
    "PUT",
    data
  );
}

export async function getAllUsers(roleFilter?: string) {
  const url = roleFilter ? `/users?roleFilter=${roleFilter}` : "/users";
  return apiCall<{ message: string; data: UserData[]; count: number }>(
    url,
    "GET"
  );
}

export async function getUsersForDropdown(): Promise<UserDropdownOption[]> {
  const response = await apiCall<{
    message: string;
    data: UserDropdownOption[];
  }>("/user-role-mapping/users-for-dropdown", "GET");
  return response.data;
}

// ------------------- MENU APIs -------------------

export const fetchMenus = async (userId: number): Promise<MenuDto[]> => {
  if (!userId) return [];
  return apiCall<MenuDto[]>(`/sidebar-menu/user-menus?userId=${userId}`, "GET");
};

export const fetchAllMenus = async (): Promise<MenuDto[]> => {
  return apiCall<MenuDto[]>("/sidebar-menu", "GET");
};

export const updateMenu = async (
  id: number,
  data: MenuDto
): Promise<MenuDto> => {
  return apiCall<MenuDto>(`/sidebar-menu/${id}`, "PUT", data);
};

export const deleteMenu = async (id: number): Promise<void> => {
  return apiCall<void>(`/sidebar-menu/${id}`, "DELETE");
};

// ------------------- USER ROLE MAPPING APIs -------------------

export async function getUserRoleMappingByUserId(userId: number) {
  return apiCall<{ message: string; data: any }>(
    `/user-role-mapping/${userId}`,
    "GET"
  );
}

export async function getUserRoleMappingById(id: string) {
  return apiCall<{ message: string; data: any }>(
    `/user-role-mapping/${id}`,
    "GET"
  );
}

export async function getUserRoleMappingDetailsById(id: string) {
  const response = await apiCall<{
    message: string;
    data: UserRoleMappingData | null;
  }>(`/user-role-mapping/details/${id}`, "GET");
  return response.data;
}

export async function getAllUserRoleMappings(filters: {
  user_id?: number;
  role_id?: number;
}) {
  const response = await apiCall<{
    message: string;
    data: UserRoleMappingData[];
  }>("/user-role-mapping/filter", "POST", filters);
  return response.data;
}

export async function createUserRoleMapping(dto: CreateUserRoleMappingData) {
  const response = await apiCall<{ message: string; data: any }>(
    "/user-role-mapping",
    "POST",
    dto
  );
  return response.data;
}

export async function updateUserRoleMapping(
  id: string,
  dto: UpdateUserRoleMappingData
) {
  const response = await apiCall<{ message: string; data: any }>(
    `/user-role-mapping/${id}`,
    "PUT",
    dto
  );
  return response.data;
}

// ------------------- DELETE APIs -------------------

export async function deleteUser(id: string) {
  const response = await apiCall<{ message: string }>(
    `/users/delete/${id}`,
    "DELETE"
  );
  return response.message;
}

export async function deleteAllMappingsByUserId(userId: number) {
  const response = await apiCall<{ message: string; data: any }>(
    `/user-role-mapping/user/${userId}`,
    "DELETE"
  );
  return response.data;
}

// ------------------- ROLE DROPDOWN APIs -------------------

export async function getRolesForDropdown(): Promise<RoleDropdownOption[]> {
  const response = await apiCall<{
    message: string;
    data: RoleDropdownOption[];
  }>("/user-role-mapping/roles-for-dropdown", "GET");
  return response.data;
}

// ------------------- ROLE MENU APIs -------------------

export const getRoleMenuMappingForRole = async (
  roleId: number
): Promise<any> => {
  return apiCall(`/role-menu/${roleId}`, "GET");
};

export const assignMenusToRole = async (roleId: number, menuIds: number[]) => {
  return apiCall("/role-menu", "POST", { roleId, menuIds });
};

export async function updateRoleMenuMapping(roleId: number, menuIds: number[]) {
  return apiCall("/role-menu/role-menu-mapping", "POST", { roleId, menuIds });
}

export async function fetchMenusForRole(roleId: number): Promise<MenuDto[]> {
  return apiCall<MenuDto[]>(`/role-menu/${roleId}`, "GET");
}

export async function updateMenusForRole(
  roleId: number,
  menuIds: number[]
): Promise<void> {
  return apiCall<void>(`/role-menu/${roleId}`, "PUT", { menuIds });
}

// ------------------- SBU / LOB APIs -------------------

export async function getSbuWithLobs() {
  return apiCall<{
    message: string; count: number; data: any[];
  }>("/users/sbu-lob", "GET");
}

export async function getUserBusiness(id: number) {
  return apiCall<{
    message: string;
    data: { user_id: number; sbus: any[]; lobs: any[]; };
  }>(`/users/${id}/business`, "GET");
}

export async function createUserJourney(
  data: CreateUserJourneyDto
): Promise<any> {
  try {
    return await apiCall<any>('/user-journey', 'POST', data);
  } catch (error) {
    await createErrorLog({
      error,
      payload: data,
      httpMethod: 'POST',
      endpoint: '/user-journey',
      errorContext: 'createUserJourney'
    });

    throw new APIError(500, 'Failed to create user journey', {
      message: error instanceof Error ? error.message : 'Unknown error occurred',
      details: error,
    });
  }
}