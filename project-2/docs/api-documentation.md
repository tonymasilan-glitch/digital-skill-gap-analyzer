# REST API Documentation

All endpoints return JSON in the standard envelope:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```
State-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) require the `X-CSRF-Token` header obtained from `GET /api/auth/me` or login/register responses.

## Endpoints
- `POST /api/auth/register` | `POST /api/auth/login` | `POST /api/auth/logout` | `GET /api/auth/me`
- `GET /api/profile` | `PUT /api/profile`
- `GET /api/careers` | `GET /api/careers/:id` | `PUT /api/careers/selected`
- `GET /api/assessments` | `POST /api/assessments/start` | `GET /api/assessments/:id/questions` | `POST /api/assessments/:id/submit` | `GET /api/assessments/history` | `GET /api/assessments/results/:id`
- `GET /api/skill-gap` | `GET /api/skill-gap/career-readiness`
- `GET /api/recommendations`
- `GET /api/roadmap` | `POST /api/roadmap/generate` | `PUT /api/roadmap/tasks/:id` | `PATCH /api/roadmap/tasks/:id/progress`
- `GET /api/progress` | `GET /api/progress/history`
- `GET /api/reports/skill-gap` | `GET /api/reports/assessment/:id`
