import type { TranslationKeys } from './translations'

const STATUS_KEYS: Record<string, TranslationKeys> = {
  OPEN: 'statusOpen',
  IN_PROGRESS: 'statusInProgress',
  CLOSED: 'statusClosed',
}

export function getStatusLabel(
  status: string,
  t: (key: TranslationKeys) => string
): string {
  const key = STATUS_KEYS[status]
  return key ? t(key) : status
}
