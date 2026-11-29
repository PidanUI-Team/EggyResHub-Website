// 分类页三层结构的第一层：content/<folder>/ 的展示信息。
// folder 由内容文件路径推导（见 shared/utils/content.ts），这里只补展示用的中文名与图标。
// 未登记的文件夹会回退为「文件夹原名 + 通用文件夹图标」，新增目录不必改这里也能显示。

export interface FolderMeta {
  label: string;
  icon: string;
  description?: string;
}

export const FOLDER_META: Record<string, FolderMeta> = {
  'desktop-beautification': {
    label: '桌面美化',
    icon: 'mdi:palette-outline',
    description: '经过美化魔改的系统镜像，以及桌面美化工具。',
  },
  'map-creator-tools': {
    label: '工坊创作者工具',
    icon: 'mdi:tools',
    description: '供《蛋仔派对》乐园地图创作者使用的工具。',
  },
};

/** 文件夹展示名（未登记的目录回退为原名） */
export function folderLabel(folder: string): string {
  return FOLDER_META[folder]?.label ?? folder;
}

/** 文件夹图标（未登记的目录回退为通用文件夹图标） */
export function folderIcon(folder: string): string {
  return FOLDER_META[folder]?.icon ?? 'mdi:folder-outline';
}

/** 文件夹描述（可选） */
export function folderDescription(folder: string): string {
  return FOLDER_META[folder]?.description ?? '';
}
