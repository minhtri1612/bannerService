const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner'); //Utility function dùng để tạo ra một đường link có gắn chữ ký bảo mật

const s3Client = new S3Client({
    region: 'ap-southeast-2'
});

module.exports.uploadBanner = async (event) => {
    try {
        const { fileName, fileType } = JSON.parse(event.body);
        const BUCKET_NAME = process.env.BUCKET_NAME;
        const command = new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: fileName,
            ContentType: fileType
        });
        const url = await getSignedUrl(s3Client, command, {
            expiresIn: 3600
        });
        return {
            statusCode: 200,
            body: JSON.stringify({ url })
        };
    } catch (error) {
        console.log(error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to generate pre-signed URL' })
        };
    }
}