export interface ReUploadResponse {
  asset_id: number
  version_id: number
  errors?: unknown
}

export interface UploadPart {
  part_number: number
  url: string
  byte_range_start: number
  byte_range_end: number // exclusive
}

export interface BeginUploadResponse {
  parts: UploadPart[]
}

export interface UploadedPart {
  part_number: number
  etag: string
}

export interface Asset {
  id: number
  name: string
}

export interface AssetVersion {
  id: number
  version: string
  state: string
  created_at: string
  changelog: string
  is_release_candidate: boolean
}

export interface AssetDetail {
  id: number
  name: string
  state: string
  versions: AssetVersion[]
}

export interface SearchResponse {
  items: Asset[]
}

export interface SSOResponseBody {
  url: string
}

export enum Urls {
  API = 'https://portal-api.cfx.re/v1/',
  SSO = 'auth/discourse?return=',
  REUPLOAD = 'assets/{id}/re-upload',
  BEGIN_UPLOAD = 'assets/{id}/versions/{version_id}/upload',
  FINALIZE_UPLOAD = 'assets/{id}/versions/{version_id}/upload/finalize',
  ASSET_DETAIL = 'assets/{id}',
  DELETE_VERSION = 'assets/{id}/versions/{version_id}'
}
