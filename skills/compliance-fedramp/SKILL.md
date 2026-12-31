---
name: compliance-fedramp
description: Assess FedRAMP and StateRAMP readiness — FIPS 199 impact level, NIST 800-53 control families, 3PAO requirements and the ATO package (SSP, POA&M, ConMon). Use when a cloud or SaaS company plans to sell to US federal agencies or state governments and wants to assess how far its own environment is from authorization.
metadata:
  replaced-by: compliance-assess
---

# FedRAMP/StateRAMP Assessment

This assessment is now made by one command. Invoke the `compliance-assess` skill with the project first, then `fedramp`, then anything else typed, flags included; with no project typed, start with `fedramp`. It covers FedRAMP and GovRAMP (formerly StateRAMP): have those that apply assessed, and say which do not.

What was typed: $ARGUMENTS
