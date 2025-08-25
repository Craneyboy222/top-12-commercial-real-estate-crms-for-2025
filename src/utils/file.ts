import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFile = async (file: File, bucketName: string): Promise<any> => {
  const params = { Bucket: bucketName, Key: file.name, Body: file };
  return await s3.upload(params).promise();
};