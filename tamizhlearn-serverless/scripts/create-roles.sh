#!/usr/bin/env bash
# Optional CLI version of section 5 of the console guide (creates the 5 Lambda roles).
# Run scripts/fill-placeholders.sh first. Not tested against a real account.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d build/iam ] || { echo "Run scripts/fill-placeholders.sh <ACCOUNT_ID> first"; exit 1; }
for r in read submit worker daily weekly; do
  name="tamizhlearn-role-$r"
  aws iam get-role --role-name "$name" >/dev/null 2>&1 || \
    aws iam create-role --role-name "$name" --assume-role-policy-document file://build/iam/trust-lambda.json >/dev/null
  aws iam attach-role-policy --role-name "$name" --policy-arn arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole
  aws iam attach-role-policy --role-name "$name" --policy-arn arn:aws:iam::aws:policy/AWSXRayDaemonWriteAccess
  aws iam put-role-policy --role-name "$name" --policy-name tamizhlearn-access --policy-document "file://build/iam/policy-$r.json"
  echo "ready: $name"
done
