provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "crm_app" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "crm-app-server"
  }
}

resource "aws_s3_bucket" "crm_app_bucket" {
  bucket = "crm-app-bucket"
  acl    = "private"
}