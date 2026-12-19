-- TaskFlow Sample Seed Data
-- Demo account credentials:
--   Email: demo@taskflow.app
--   Password: Password123!
USE taskflow_db;

INSERT INTO users (name, email, password)
VALUES (
  'Alex Rivera',
  'demo@taskflow.app',
  '$2b$10$tVrocyZk7.PRSErNP.cUSOqrT2HKVipbTfWk.ZEWZxgusC8yTNmXm'
)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  password = VALUES(password);

SET @demo_user_id = (SELECT id FROM users WHERE email = 'demo@taskflow.app' LIMIT 1);

INSERT INTO tasks (user_id, title, description, priority, status, start_date, deadline)
VALUES
  (@demo_user_id, 'Finalize Q4 product roadmap', 'Align engineering and design milestones for the upcoming release.', 'High', 'In Progress', DATE_SUB(CURDATE(), INTERVAL 4 DAY), CURDATE()),
  (@demo_user_id, 'Submit quarterly tax documents', 'Upload signed PDFs to the accounting portal.', 'High', 'Pending', DATE_SUB(CURDATE(), INTERVAL 6 DAY), DATE_SUB(CURDATE(), INTERVAL 2 DAY)),
  (@demo_user_id, 'Refactor authentication middleware', 'Ensure httpOnly cookie handling and token expiry checks are covered.', 'High', 'Completed', DATE_SUB(CURDATE(), INTERVAL 5 DAY), DATE_SUB(CURDATE(), INTERVAL 1 DAY)),
  (@demo_user_id, 'Prepare sprint demo slides', 'Highlight dashboard analytics and AI assistant improvements.', 'Medium', 'Pending', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY)),
  (@demo_user_id, 'Review pull requests for API rate limiting', 'Check express-rate-limit thresholds and error payloads.', 'Medium', 'In Progress', DATE_SUB(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 3 DAY)),
  (@demo_user_id, 'Update dependencies & run security audit', 'Verify npm audit and lockfile integrity.', 'Low', 'Completed', DATE_SUB(CURDATE(), INTERVAL 3 DAY), DATE_SUB(CURDATE(), INTERVAL 1 DAY)),
  (@demo_user_id, 'Plan team retrospective agenda', 'Collect feedback topics and action items.', 'Low', 'Pending', DATE_ADD(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 5 DAY));
