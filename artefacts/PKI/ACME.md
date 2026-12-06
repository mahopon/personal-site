# Automatic Certificate Management Environment

It is a protocol taht automates the issuances, renewal, and revocation of TLS/SSL certificates.

## How it works

Imagine a web server at www.x.com that wants to obtain a TLS certificate

There are 2 parties involved in this transaction:
- ACME Client -> client
- CA

Steps:
1. Client initiates an order with the CA
2. CA requests domain validation to prove the client controls the domain www.x.com
3. Client completes a challenge (Various ways, can be DNS, HTTP, or other form of challenges)
4. CA validates the challenge and authorizes cert issuances
5. Client generates cert signing request and submits it to CA for signing
6. CA signs the certificate and returns the X.509 certificate
7. Client installs cert on the server

## Some challenges

- HTTP-01
    - CA checks a specific HTTP endpoint on the domain

- DNS-01
    - CA checks a TXT record in your DNS zone


## Where I have applied this previously

1. Using certbot with Let's Encrypt CA to do ACME via DNS
2. Similar to certbot usage, but using Traefik to do it natively
