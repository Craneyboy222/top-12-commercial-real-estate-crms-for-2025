ALTER TABLE Users
  ADD CONSTRAINT chk_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

ALTER TABLE CRMs
  ADD CONSTRAINT chk_pricing_format CHECK (pricing ~* '^[\d]+(\.[\d]{1,2})?$');