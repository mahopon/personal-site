# Troubleshooting AWS IAM Roles Anywhere with step-ca

## Overview

I was setting up AWS IAM Roles Anywhere to allow a VM outside AWS to obtain temporary AWS credentials without relying on static access keys.

The goal was to use a locally managed PKI through `step-ca` to issue X.509 certificates, which AWS IAM Roles Anywhere would use to authenticate the VM. This would then be implemented in my homelab.

During setup, I encountered an `InvalidSignature` error when running `aws_signing_helper credential-process`.

The troubleshooting process revealed two separate configuration issues:

1.  The certificate chain was not being supplied correctly.
2.  The VM's system clock was approximately two days behind. (Verified via date and timedatectl)

------------------------------------------------------------------------

## 1. Initial Architecture

The intended architecture was:

``` text
                    Local PKI
                       |
                    Root CA
                       |
                 Intermediate CA
                       |
                  vm.crt / vm.key
                       |
                       v
                  External VM
                       |
              aws_signing_helper
                       |
                       v
             AWS IAM Roles Anywhere
                       |
                 Trust Anchor
                       |
                  IAM Profile
                       |
                    IAM Role
                       |
              Temporary AWS Credentials
```

The VM uses its X.509 certificate and corresponding private key to
authenticate with IAM Roles Anywhere.

AWS validates the certificate chain against the configured Trust Anchor
before issuing temporary credentials.

## 2. Initial InvalidSignature Error

When running:

``` bash
aws_signing_helper credential-process \\
  --certificate vm.crt \\
  --private-key vm.key \\
  --trust-anchor-arn <TA_ARN> \\
  --profile-arn <PROFILE_ARN> \\
  --role-arn <ROLE_ARN> \\
  --region ap-southeast-1
```

I received an `InvalidSignature` error.

Initially, I suspected that the private key and certificate might not match.

### Verify the key pair

``` bash
openssl x509 -in vm.crt -pubkey -noout \\
  | openssl pkey -pubin -outform DER \\
  | sha256sum

openssl pkey -in vm.key -pubout -outform DER \\
  | sha256sum
```

Both hashes should be identical.

I also tested the signing helper independently using:

``` bash
aws_signing_helper sign-string \\
  --certificate vm.crt \\
  --private-key vm.key \\
  "hello"
```

The helper was able to perform the signing operation, suggesting that
the certificate and private key were usable together.

## 3. Discovering the Certificate Chain

I initially assumed that `vm.crt` was signed directly by the Root CA.

However, inspecting the certificate revealed that it was actually signed
by the Intermediate CA.

The actual hierarchy was:

``` text
Root CA
   |
   v
Intermediate CA
   |
   v
vm.crt
```

This explained why my initial certificate verification attempt failed.

### Verify the certificate issuer

``` bash
openssl x509 -in vm.crt -noout -issuer -subject
```

Then inspect the Root CA:

``` bash
openssl x509 -in root_ca.crt -noout -subject
```

The issuer of `vm.crt` corresponded to the Intermediate CA, not the Root CA.

### Verify the complete certificate chain

The correct verification command was:

``` bash
openssl verify \\
  -CAfile root_ca.crt \\
  -untrusted intermediate.crt \\
  vm.crt
```

This tells OpenSSL to:

-   Trust `root_ca.crt` as the root of trust.
-   Use `intermediate.crt` as an untrusted intermediate certificate.
-   Verify `vm.crt` against that chain.

At this point, I encountered another error:

``` text
error 9 at 0 depth lookup: certificate is not yet valid
```

## 4. Discovering System Clock Drift

The certificate chain was now being evaluated, but OpenSSL reported that
the certificate was not yet valid.

I inspected the certificate validity periods:

``` bash
openssl x509 -in vm.crt -noout -dates
openssl x509 -in intermediate.crt -noout -dates
openssl x509 -in root_ca.crt -noout -dates
```

I then checked the VM's system time:

``` bash
date -u
timedatectl status
```

The VM's clock was approximately two days behind.

This was the actual cause of the `certificate is not yet valid` error.

X.509 certificate validation checks the current system time against the
certificate's `Not Before` and `Not After` timestamps.

Even a correctly issued certificate can fail validation if the machine's
clock is incorrect.

## 5. Fixing Time Synchronization with Chrony

Since the VM was running RHEL 9, I used Chrony to synchronize its system
clock.

First, enabled and started the service:

``` bash
sudo systemctl enable --now chronyd
```

Checked synchronization:

``` bash
chronyc tracking
```

Then forced an immediate clock correction:

``` bash
sudo chronyc makestep
```

Finally, verified the system time:

``` bash
date -u
timedatectl status
```

The clock was now synchronized.

## 6. Final Certificate Verification

After correcting the system clock, I reran:

``` bash
openssl verify \\
  -CAfile root_ca.crt \\
  -untrusted intermediate.crt \\
  vm.crt
```

The verification succeeded:

``` text
vm.crt: OK
```

This confirmed that the certificate chain was valid when evaluated
against the corrected system clock.

## 7. Final Configuration

The resulting configuration is:

  -----------------------------------------------------------------------
  Component                           Purpose
  ----------------------------------- -----------------------------------
  Root CA                             AWS IAM Roles Anywhere Trust Anchor

  Intermediate CA                     Signs client certificates

  `vm.crt`                            VM's client certificate

  `vm.key`                            VM's corresponding private key

  `intermediate.crt`                  Intermediate certificate supplied
                                      to the signing helper

  Chrony                              Keeps VM system time synchronized
  -----------------------------------------------------------------------

The credential helper should include the intermediate certificate:

``` bash
aws_signing_helper credential-process \\
  --certificate vm.crt \\
  --private-key vm.key \\
  --intermediates intermediate.crt \\
  --trust-anchor-arn <TA_ARN> \\
  --profile-arn <PROFILE_ARN> \\
  --role-arn <ROLE_ARN> \\
  --region ap-southeast-1
```

## 8. Lessons Learned

### Certificate signing and certificate chain validation are different

A private key successfully signing a message does not establish that AWS trusts the certificate.

There are separate checks:

-   Does the private key correspond to the certificate's public key?
-   Can the certificate chain be validated against a trusted CA?
-   Is the certificate currently valid?
-   Can AWS verify the signed authentication request?

### Intermediate certificates matter

A root CA does not necessarily sign client certificates directly.

When an intermediate CA is involved, the certificate chain must be supplied so that the verifier can build the path back to the trusted root.

### Time synchronization is an infrastructure dependency

Clock drift can break more than certificate validation.

It can also affect:

-   TLS connections.
-   AWS request signing.
-   Kerberos authentication.
-   Distributed systems and log correlation.

Time synchronization should therefore be part of the initial VM provisioning process.

### Troubleshoot one layer at a time

Instead of repeatedly regenerating certificates or changing AWS
configurations, isolate each layer:

1.  Verify private key and certificate pairing.
2.  Test local signing.
3.  Inspect certificate issuer and subject.
4.  Verify the complete certificate chain.
5.  Check certificate validity periods.
6.  Check system time synchronization.
7.  Retry AWS authentication.

This makes it easier to identify the actual failure instead of changing multiple variables simultaneously.

## 9. Future Improvements

-   Add Chrony configuration to my Ansible baseline.
-   Automate certificate renewal using `step-ca`.
-   Investigate short-lived certificate issuance and rotation.
-   Automate AWS Roles Anywhere credential provisioning.
-   Add a health check that verifies certificate expiry and time synchronization.
-   Document the entire PKI lifecycle, including root CA, intermediate CA and leaf certificate management.

## Key Takeaway

The investigation exposed an incomplete certificate chain and, ultimately, a two-day clock drift on the VM that prevented successful certificate validation.

OpenSSL certificate verification succeeded after correcting the VM's clock. The final AWS `credential-process` authentication should still be tested independently to confirm that temporary credentials are successfully issued.

