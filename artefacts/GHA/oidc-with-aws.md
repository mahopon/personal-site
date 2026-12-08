# Setting up OIDC with AWS for short-lived credentials

## Overview

I was setting up OIDC with AWS on GitHub Actions (GHA) to allow short-lived credentials to push to an ECR private registry.

The goal is to learn and make use of GHA which is commonly used for personal projects and gain experience with it, so I have experience with more than just GitLab CI.

## 1. Setup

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

## 2. Using OIDC in GHA

In GHA (.github/workflows/xxx.yml), add the following permissions either at top-level or in the job where you want to authenticate with OIDC
```yaml
permissions:
    id-token: write
```

And use the job maintained by AWS:
```yaml
steps:
- name: Configure AWS credentials
  uses: aws-actions/configure-aws-credentials@dc15517bef6b1d2dbba9c6871a971c61ecfbc08e
  with:
    role-to-assume: ${{ inputs.role-arn }}
    aws-region: ${{ inputs.aws-region }}

```

With your own inputs.

## 3. Result

As a result, short-lived credentials should be generated for the duration of the job. Outside of the job where credentails were generated, they are not applicable.
