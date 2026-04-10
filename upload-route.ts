import { auth } from '@/auth'
import { r2Client, R2_BUCKET, R2_PUBLIC_URL } from '@/lib/r2'
import { PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

export async function POST(req: Request) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: '로그인이 필요합니다' }, { status: 401 })
  }

  const { fileType } = await req.json()

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowedTypes.includes(fileType)) {
    return NextResponse.json({ error: '허용되지 않는 파일 형식입니다' }, { status: 400 })
  }

  const ext = fileType.split('/')[1]
  const fileKey = `thumbnails/${uuidv4()}.${ext}`

  const command = new PutObjectCommand({
    Bucket: R2_BUCKET,
    Key: fileKey,
    ContentType: fileType,
    ContentLength: 5 * 1024 * 1024, // 최대 5MB
  })

  const uploadUrl = await getSignedUrl(r2Client, command, { expiresIn: 900 }) // 15분

  return NextResponse.json({
    uploadUrl,
    fileKey,
    publicUrl: `${R2_PUBLIC_URL}/${fileKey}`,
  })
}
