import { useMemo } from 'react';

type IdObj = { id: number | string };
type Bg = { id: number | string; sbus?: any[]; cluster_name?: string };
type Lob = { id: number | string; sbu?: IdObj; lob_name?: string };
type SubLob = { id: number | string; lob?: IdObj; sub_lob_name?: string };

export function useCascadedSelects(
  bgId: string,
  sbuId: string,
  lobId: string,
  bgOptions: Bg[],
  allLobs: Lob[],
  allSubLobs: SubLob[]
) {
  const sbuOptions = useMemo(() => {
    const bg = bgOptions.find((b) => String(b.id) === String(bgId));
    return bg?.sbus ?? [];
  }, [bgId, bgOptions]);

  const lobOptions = useMemo(() => {
    if (!sbuId) return [];
    return allLobs.filter((l) => String(l.sbu?.id) === String(sbuId));
  }, [sbuId, allLobs]);

  const sublobOptions = useMemo(() => {
    if (!lobId) return [];
    return allSubLobs.filter((sl) => String(sl.lob?.id) === String(lobId));
  }, [lobId, allSubLobs]);

  return { sbuOptions, lobOptions, sublobOptions };
}
