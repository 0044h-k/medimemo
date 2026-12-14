INSERT INTO users (username, password, created_at) VALUES ('testuser', 'temporary', CURRENT_TIMESTAMP);

INSERT INTO health_records (user_id, record_date, taken_morning, taken_noon, taken_evening, taken_bedtime, memo, created_at, updated_at) VALUES
                                                                                                                                             (1, '2026-12-12', TRUE, TRUE, TRUE, FALSE, '鼻水ましになった。咳は止まらず。', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
                                                                                                                                             (1, '2026-12-13', TRUE, FALSE, TRUE, TRUE, '忙しくて昼食後薬を飲み忘れた。', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);