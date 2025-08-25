output "instance_id" {
  description = "The ID of the EC2 instance"
  value       = aws_instance.crm_app.id
}

output "s3_bucket_arn" {
  description = "The ARN of the S3 bucket"
  value       = aws_s3_bucket.crm_app_bucket.arn
}