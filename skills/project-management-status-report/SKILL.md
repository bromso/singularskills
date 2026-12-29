---
name: project-management-status-report
description: Generate a project status report for leadership in RAG format — progress against milestones, top risks and issues, timeline confidence, asks and capacity. Use when leadership or a steering group wants to know where the project stands and what it needs from them.
disable-model-invocation: true
metadata:
  argument-hint: "[project]"
  replaced-by: project-management-create status-report
---

# Status Report

This skill is now an artefact. Invoke the `project-management-create` skill with the project first, then `status-report`, then anything else typed, without flags; with no project typed, start with `status-report`. What was typed: $ARGUMENTS
