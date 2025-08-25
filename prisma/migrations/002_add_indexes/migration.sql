CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_crms_name ON CRMs(name);
CREATE INDEX idx_reviews_user_id ON Reviews(user_id);
CREATE INDEX idx_reviews_crm_id ON Reviews(crm_id);
CREATE INDEX idx_bookmarks_user_id ON Bookmarks(user_id);