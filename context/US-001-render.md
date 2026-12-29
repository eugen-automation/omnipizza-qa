# OmniPizza synthetic sandbox • 2026-12-29

The user authorized US-001 on https://omnipizza-frontend.onrender.com and https://omnipizza-backend.onrender.com plus a physical Android test using Maestro. No general permission for future jobs. Use US and en. Keep tokens transient, with no raw responses or device identifiers in reports.

Baseline QA documents 720b294 specify four eligible personas. The supplied deployment brief and live Web selectors add a11y_glitch_user and security_glitch_user and market SA. Keep extra checks exploratory pending source reconciliation. Exclude locked_out_user from positive login. Select a market before submitting login. Never inject a token to test the login UI.

OpenAPI at /api/openapi.json reported API version 1.0.0. LoginRequest username 3–50 and password 6–100 match the story. LoginResponse does not require token_type in its required array. US-001 AC2 requires it and live observations include it. API owner should reconcile the schema. No immutable deployment revision supplied.

Android release https://github.com/gsanchezm/OmniPizza/releases/tag/v1.1.8, package com.omnipizza.app, release APK SHA-256 1059e9468145761710c9884b37e9fbc76da8e75eb9666dc0867d82a546cda6a4 verified against release metadata. Installed versionName 1.1.8 verified via package manager. No iOS device or simulator connected.