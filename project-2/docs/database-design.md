# Database Design Documentation

## Core Tables (14)
1. `users` - Student authentication credentials (`email`, `password_hash`).
2. `student_profiles` - Academic details and active `selected_career_id`.
3. `careers` - Predefined career tracks (Full Stack, Frontend, Backend, Python, Data Analyst).
4. `skills` - Master technical skill catalog.
5. `career_skills` - Career-to-skill mapping with `required_proficiency`, `importance_weight`, and `prerequisite_skill_id`.
6. `assessments` - Student assessment attempts.
7. `questions` - Preloaded MCQ bank linked to `skills`.
8. `question_options` - Four answer choices per question (`is_correct` protected server-side).
9. `assessment_answers` - Student selections per assessment attempt.
10. `assessment_results` - Calculated per-skill proficiency (`obtained_marks`, `total_marks`, `proficiency_percentage`).
11. `learning_resources` - Offline-accessible resource catalog.
12. `learning_roadmaps` - Personalized career roadmaps.
13. `roadmap_tasks` - Ordered learning tasks with progress tracking.
14. `student_progress` - Time-series snapshots of career readiness and assessment coverage.
