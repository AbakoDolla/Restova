# Auth module

Owns JWT access/refresh token flows, password hashing, session rotation and role-based authorization. Keep authentication concerns here; domain modules should consume the authenticated principal rather than reimplementing token logic.