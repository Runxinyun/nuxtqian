import dayjs from 'dayjs';

type TranslateFn = (key: string, params?: Record<string, unknown>) => string;
export type ExpireHintTone = 'muted' | 'warning' | 'danger';

const diffExpireDays = (endTime: string | number | Date) => {
  const end = dayjs(endTime);
  if (!end.isValid()) return null;
  return end.startOf('day').diff(dayjs().startOf('day'), 'day');
};

/** 根据到期时间生成「（X天后到期）」等副文案 */
export function formatExpireDaysHint(
  endTime: string | number | Date | null | undefined,
  t: TranslateFn,
): string {
  if (endTime == null || endTime === '') return '';

  const days = diffExpireDays(endTime);
  if (days == null) return '';

  if (days > 0) {
    return t('server_list.expire_in_days', { days });
  }
  if (days === 0) {
    return t('server_list.expire_today');
  }
  return t('server_list.expired_days', { days: Math.abs(days) });
}

export function getExpireHintTone(endTime: string | number | Date | null | undefined): ExpireHintTone {
  if (endTime == null || endTime === '') return 'muted';

  const days = diffExpireDays(endTime);
  if (days == null) return 'muted';
  if (days < 0) return 'danger';
  if (days <= 7) return 'warning';
  return 'muted';
}
