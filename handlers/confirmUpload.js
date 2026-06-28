const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');

const dynamoDBClient = new DynamoDBClient({
    region: 'ap-southeast-2'
});

module.exports.confirmUpload = async (event) => {
    try {
        const tableName = process.env.BANNERS_TABLE;
        const bucketName = process.env.BUCKET_NAME;

        const record = event.Records[0];
        const fileName = record.s3.object.key;

        const imageUrl = `https://${bucketName}.s3.amazonaws.com/${fileName}`;
        const putItemCommand = new PutItemCommand({
            TableName: tableName,
            Item: {
                fileName: { S: fileName },
                imageUrl: { S: imageUrl },

            }
        });
        await dynamoDBClient.send(putItemCommand);
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Upload confirmed successfully' })
        };
    } catch (error) {
        console.log(error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to confirm upload' })
        };
    }
}