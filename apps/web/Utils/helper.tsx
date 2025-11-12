import Cookies from "js-cookie";
import { createUserJourney } from "@/services/api-service";
import { Client, SrHolder, Promoter, Collateral, Guarantor, Distribution, Target, Buyer } from './Interface';

// -------------------- CSV Utility --------------------
export const convertToCSV = (objArray: any[]): string => {
  if (!objArray.length) return "";

  const headers = Object.keys(objArray[0]);
  const rows = objArray.map((row) =>
    headers.map((field) => `"${row[field] ?? ""}"`).join(",")
  );

  return [headers.join(","), ...rows].join("\r\n");
};

// -------------------- Object Utility --------------------
export function omit<T extends object, K extends keyof any>(
  obj: T,
  keys: K[]
): Omit<T, Extract<keyof T, K>> {
  const clone = { ...obj };
  for (const key of keys) {
    delete (clone as any)[key];
  }
  return clone;
}

// -------------------- JWT & Storage --------------------
export type DecodedToken = {
  id: number; // user id
  email: string;
  first_name: string;
  iat: number;
  exp: number;
  user_code: string,
  role_id: number;
  role_name: string | null;
};

export const getUserFromToken = (): DecodedToken | null => {
  const token = Cookies.get("token");
  if (!token) return null;

  try {
    const payload = token.split(".")[1];
    if (!payload) {
      console.error("Token payload is undefined");
      return null;
    }
    const decoded = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
    );
    return decoded as DecodedToken;
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
};

export const storage = {
  getUser: () => getUserFromToken(),

  removeUser: () => Cookies.remove("token"),

  getUserId: () => getUserFromToken()?.id ?? null,
  getUserEmail: () => getUserFromToken()?.email ?? null,
  getUserFirstName: () => getUserFromToken()?.first_name ?? null,
  getUserCode: () => getUserFromToken()?.user_code ?? null,
  getRoleById: () => getUserFromToken()?.role_id ?? null,
  getUserRole: () => getUserFromToken()?.role_name ?? null,
};

// -------------------- System Info --------------------
export interface SystemInfo {
  physical_ip: string;
  logical_ip: string;
  http_header: string;
  http_url: string;
  browser: string;
  browser_version: string;
  device_type: string;
  os: string;
  os_version: string;
}

export async function getSystemInfo(): Promise<SystemInfo> {
  const userAgent = navigator.userAgent;
  const platform = navigator.platform;
  const httpUrl = window.location.href;

  const getDeviceType = () => {
    if (/Mobi/i.test(userAgent)) return "Mobile";
    if (/Tablet|iPad/i.test(userAgent)) return "Tablet";
    return "Desktop";
  };

  const browser = (() => {
    if (/Edg/i.test(userAgent)) return "Edge";
    if (/Chrome/i.test(userAgent)) return "Chrome";
    if (/Firefox/i.test(userAgent)) return "Firefox";
    if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) return "Safari";
    return "Unknown";
  })();

  const browserVersionMatch = userAgent.match(
    /(Edg|Chrome|Firefox|Safari)\/([\d.]+)/
  );
  const browser_version = browserVersionMatch?.[2] ?? "Unknown";

  const os = platform;
  const os_version = navigator.appVersion;

  const ipResponse = await fetch("https://api64.ipify.org?format=json");
  const ipData = await ipResponse.json();
  const ip = ipData.ip;

  return {
    physical_ip: ip,
    logical_ip: ip,
    http_header: "", // frontend cannot access
    http_url: httpUrl,
    browser,
    browser_version,
    device_type: getDeviceType(),
    os,
    os_version,
  };
}

// -------------------- User Journey --------------------
export const trackUserJourney = async (
  activity: string,
  userId: number,
  module: string,
  tableName: string = "users",
  tableId: number = userId,
  isAdmin: number = 0
) => {
  try {
    const systemInfo = await getSystemInfo();
    await createUserJourney({
      ...systemInfo,
      activity,
      module_name: module,
      user_id: userId,
      table_name: tableName,
      table_id: tableId,
      admin: isAdmin,
    });
  } catch (err) {
    console.error("User journey tracking failed", err);
  }
};

export const isClientFilled = (client: Client): boolean => {
  return client?.clientName?.trim() !== '' && 
         (client?.clientPan?.trim() !== '' || client?.clientCin?.trim() !== '');
};

export const isSrHolderFilled = (holder: SrHolder): boolean => {
  return holder?.srHolderName?.trim() !== '' && 
         (holder?.srHolderPan?.trim() !== '' || holder?.srHolderCin?.trim() !== '');
};

export const isPromoterFilled = (promoter: Promoter): boolean => {
  return promoter?.promoterName?.trim() !== '';
};

export const isCollateralFilled = (collateral: Collateral): boolean => {
  return collateral?.collateralName?.trim() !== '';
};

export const isGuarantorFilled = (guarantor: Guarantor): boolean => {
  return guarantor?.guarantorName?.trim() !== '';
};

export const isDistributionFilled = (dist: Distribution): boolean => {
  return dist?.propertyName?.trim() !== '';
};

export const isTargetFilled = (target: Target): boolean => {
  return target?.targetName?.trim() !== '';
};

export const isBuyerFilled = (buyer: Buyer): boolean => {
  return buyer?.buyerName?.trim() !== '';
};
