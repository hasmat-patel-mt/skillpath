---
title: "Cloud and infrastructure as code"
description: "Build the same environment twice, and remove it cleanly."
order: 7
minutes: 16
level: "Intermediate"
quiz:
  - question: "What is the main gain of describing servers in files?"
    options: ["The setup can be reviewed and repeated", "The servers run without costing money", "The application needs no more testing"]
    answer: 0
    explain: "A file can be read by others, kept in version control and applied again."
  - question: "What should you read before running apply?"
    options: ["The plan of what will change", "The list of all cloud products", "The logs from the last release"]
    answer: 0
    explain: "The plan shows what will be created, changed or destroyed."
  - question: "Where should a database password live?"
    options: ["In a secrets manager", "In the Terraform file", "In the project readme"]
    answer: 0
    explain: "Secrets do not belong in files that are shared or committed."
task: "Using your own cloud account, write a Terraform file for one storage bucket. Run plan, apply and destroy. Set a budget alert first, because cloud use can cost money."
solution: |
  terraform init
  terraform plan       # expect: 1 to add
  terraform apply
  terraform plan       # expect: no changes
  terraform destroy    # expect: 1 to destroy
---

You will usually work in the customer's cloud: AWS, Azure or Google Cloud. Learn one well. The ideas carry over even though the names change.

## The parts you will meet

| Need | What it is |
|---|---|
| Run code | A virtual machine, a container service or a function |
| Store files | Object storage |
| Store records | A managed database |
| Control access | Roles and policies |
| Keep secrets | A secrets manager |
| See what happens | Logs, metrics and alerts |

## Describe it in files

Clicking in a web console is hard to repeat and easy to forget. Infrastructure as code, with a tool such as Terraform, writes the setup down.

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "uploads" {
  bucket = "acme-orders-uploads-4821"  # must be unique across AWS
}
```

```bash
terraform init      # download the provider
terraform plan      # show what would change
terraform apply     # make the change, after you confirm
```

Terraform records what it built in a **state** file. It can contain sensitive values, so store it somewhere shared and protected, not in Git.

## In a customer's account

- Ask which region the data must stay in.
- Give each service only the access it needs.
- Label what you create, so it can be found and removed.
- Agree who pays, and set budget alerts.

## Worked example

Label everything and keep the bucket private. This replaces the `provider` block above and adds one resource:

```hcl
provider "aws" {
  region = "ap-south-1"

  default_tags {
    tags = { project = "orders", owner = "your-team" }
  }
}

resource "aws_s3_bucket_public_access_block" "uploads" {
  bucket                  = aws_s3_bucket.uploads.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
```

Read every line of `terraform plan` before you apply it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing things in the console afterwards | Change the files. |
| The state file in Git | Use protected shared storage. |
| Test resources left running | Remove them, and set budget alerts. |

## Key takeaways

- Learn one cloud properly.
- Read the plan before you apply it.
- Know how to remove everything you made.
