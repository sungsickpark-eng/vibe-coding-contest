import { auth } from '@/auth'
import { isR2Configured, r2Client, R2_BUCKET, R2_PUBLIC_URL } from '@/lib/r2'
import { PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const maxFileSize = 5 * 1024 * 1024

export async function POST(req: Request) {
  if (!isR2Configured) {
    return NextResponse.json({ error: 'R2 업로드 설정이 비어 있습니다. 환경변수를 확인해주세요.' }, { status: 500 })
  }

  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: '로그인이 필요합니다' }, { status: 401 })
  }

  const contentType = req.headers.get('content-type') ?? ''

  if (contentType.includes('multipart/form-data')) {
    const formData = await req.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return NextResponse.json({ error: '업로드할 파일이 없습니다' }, { status: 400 })
    }

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: '허용되지 않는 파일 형식입니다' }, { status: 400 })
    }

    if (file.size <= 0 || file.size > maxFileSize) {
      return NextResponse.json({ error: '이미지는 5MB 이하만 업로드할 수 있습니다' }, { status: 400 })
    }

    const ext = file.type.split('/')[1]
    const fileKey = `thumbnails/${uuidv4()}.${ext}`

    try {
      const bodyBuffer = Buffer.from(await file.arrayBuffer())

      await r2Client.send(
        new PutObjectCommand({
          Bucket: R2_BUCKET,
          Key: fileKey,
          Body: bodyBuffer,
          ContentType: file.type,
          ContentLength: file.size,
        })
      )

      return NextResponse.json({
        fileKey,
        publicUrl: `${R2_PUBLIC_URL}/${fileKey}`,
      })
    } catch {
      return NextResponse.json({ error: 'R2 업로드에 실패했습니다. 잠시 후 다시 시도해주세요.' }, { status: 500 })
    }
  }

  const { fileType, fileSize } = await req.json()

  if (!allowedTypes.includes(fileType)) {
    return NextResponse.json({ error: '허용되지 않는 파일 형식입니다' }, { status: 400 })
  }

  if (typeof fileSize !== 'number' || fileSize <= 0 || fileSize > maxFileSize) {
    return NextResponse.json({ error: '이미지는 5MB 이하만 업로드할 수 있습니다' }, { status: 400 })
  }

  const ext = fileType.split('/')[1]
  const fileKey = `thumbnails/${uuidv4()}.${ext}`

  const command = new PutObjectCommand({
    Bucket: R2_BUCKET,
    Key: fileKey,
    ContentType: fileType,
    ContentLength: fileSize,
  })

  try {
    const uploadUrl = await getSignedUrl(r2Client, command, { expiresIn: 900 }) // 15분

    return NextResponse.json({
      uploadUrl,
      fileKey,
      publicUrl: `${R2_PUBLIC_URL}/${fileKey}`,
    })
  } catch {
    return NextResponse.json({ error: 'R2 서명 URL 생성에 실패했습니다. R2 설정을 확인해주세요.' }, { status: 500 })
  }
}
