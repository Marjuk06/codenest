import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const R2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.NEXT_PUBLIC_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.NEXT_PUBLIC_R2_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.NEXT_PUBLIC_R2_SECRET_ACCESS_KEY || "",
  },
});

export const uploadToR2 = async (file: File, folder: string) => {
  const fileName = `${folder}/${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
  
  await R2.send(new PutObjectCommand({
    Bucket: process.env.NEXT_PUBLIC_R2_BUCKET_NAME,
    Key: fileName,
    Body: file,
    ContentType: file.type,
  }));

  return `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${fileName}`;
};