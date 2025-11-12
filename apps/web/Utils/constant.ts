import { Side, YesNo } from "./Interface";

export const YES_NO_OPTIONS: YesNo[] = ['Yes', 'No'];
export const CLIENT_TYPE_OPTIONS = ['Indian', 'Foreign'];
export const SIDE_OPTIONS: Side[] = ['Buyside', 'Sellside'];

export const SECTION_IDS = {
  ORGANIZATIONAL_STRUCTURE: 1,
  CLIENT: 2,
  PROMOTER: 3,
  BUY_SELL_SIDE: 4,
  TARGET_BUYER: 5,
  COLLATERAL_GUARANTOR: 6,
  DISTRIBUTION: 7,
} as const;

export const ALWAYS_VISIBLE_SECTIONS = [
  SECTION_IDS.ORGANIZATIONAL_STRUCTURE,
  SECTION_IDS.CLIENT,
];
