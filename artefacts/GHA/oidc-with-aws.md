# Setting up OIDC with AWS for short-lived credentials

## Overview

I was setting up OIDC with AWS on GitHub Actions (GHA) to allow short-lived credentials to push to an ECR private registry.

The goal is to learn and make use of GHA which is commonly used for personal projects and gain experience with it, so I have experience with more than just GitLab CI.

## Setup

Setting up OIDC with GHA is similar to GitLab CI. The biggest difference in setting up GHA as compared to GitLab CI lies in the fact that is that GHA forms the sub claim differently.

In GitLab CI:
`project_path:{group}/{project}:ref_type:{type}:ref:{branch}`

Whereas in GHA:
`repo:{owner}@{actor_id}/{repository}@repo_id:ref:refs/heads/{branch}`

This mainly affects the trust policy of the assumed role, namely:

```json
        {
            "Sid": "AllowAssumeWithWebIdentity",
            "Effect": "Allow",
            "Principal": {
                "Federated": "arn:aws:iam::{AWS_ACCOUNT_ID}:oidc-provider/token.actions.githubusercontent.com"
            },
            "Condition": {
                "StringEquals": {
                    "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
                    "token.actions.githubusercontent.com:sub": "repo:{owner}@{actor_id}/{repo_name}@{repo_id}:ref:refs/heads/main"
                }
            },
            "Action": "sts:AssumeRoleWithWebIdentity"
        }
```
