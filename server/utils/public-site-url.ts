const PREVIEW_WORKER_NAME = 'puzzle-zimablue'

export function resolvePublicSiteUrl(configuredSiteUrl: string, requestUrl: string): string {
  const configuredOrigin = configuredSiteUrl.replace(/\/$/, '')

  try {
    const url = new URL(requestUrl)
    const labels = url.hostname.split('.')
    const previewLabel = labels[0] ?? ''
    const isWorkerPreview = url.protocol === 'https:'
      && !url.port
      && !url.username
      && !url.password
      && labels.length === 4
      && labels[1]
      && labels[2] === 'workers'
      && labels[3] === 'dev'
      && previewLabel.length > PREVIEW_WORKER_NAME.length + 1
      && previewLabel.endsWith(`-${PREVIEW_WORKER_NAME}`)

    return isWorkerPreview ? url.origin : configuredOrigin
  } catch {
    return configuredOrigin
  }
}
