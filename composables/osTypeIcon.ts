/**
 * 操作系统分类名称 → Iconify 图标名（与云服务器 / 独立服务器购买页 system.vue 一致）
 */
export const OS_CLASS_ICON_MAP: Record<string, string> = {
  windows: 'devicon:windows8',
  macos: 'logos:apple',
  ubuntu: 'logos:ubuntu',
  debian: 'logos:debian',
  fedora: 'logos:fedora',
  redhat: 'logos:redhat',
  centos: 'logos:centos-icon',
  arch: 'logos:archlinux',
  android: 'devicon:android',
  ios: 'logos:apple',
  chromeos: 'simple-icons:googlechrome',
  opensuse: 'logos:opensuse',
  manjaro: 'logos:manjaro',
  linuxmint: 'logos:linux-mint',
  kali: 'simple-icons:kalilinux',
  alpine: 'simple-icons:alpinelinux',
  oraclelinux: 'logos:oracle',
  raspbian: 'logos:raspberry-pi',
  solaris: 'logos:solarwinds',
  freebsd: 'logos:freebsd',
};

export function resolveOsClassIcon(className: string | null | undefined): string {
  if (className == null || className === '') return '';
  const raw = String(className).trim();
  const key = raw.toLowerCase();
  return OS_CLASS_ICON_MAP[key] || OS_CLASS_ICON_MAP[raw] || '';
}
