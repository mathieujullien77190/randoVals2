import { URL_PARAM } from './constants'

export const readUrlKey = (): string => new URLSearchParams(window.location.search).get(URL_PARAM)?.trim() ?? ''
