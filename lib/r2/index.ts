import { S3Client } from '@aws-sdk/client-s3'

const accountId = process.env.R2_ACCOUNT_ID?.trim()
const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim()
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim()
const bucket = process.env.R2_BUCKET_NAME?.trim()
const publicUrl = process.env.R2_PUBLIC_URL?.trim()

export const isR2Configured = Boolean(accountId && accessKeyId && secretAccessKey && bucket && publicUrl)

export const r2Client = new S3Client({
  region: 'auto',
  endpoint: accountId ? `https://${accountId}.r2.cloudflarestorage.com` : undefined,
  credentials: {
    accessKeyId: accessKeyId ?? '',
    secretAccessKey: secretAccessKey ?? '',
  },
})

export const R2_BUCKET = bucket ?? ''
export const R2_PUBLIC_URL = publicUrl ?? ''