-- Numbers for each member, read from the tree PDF Atomy exports (for the 분석 / Analysis tab).
ALTER TABLE members ADD COLUMN position TEXT;       -- highest position on Atomy, e.g. Sales Person, Sales Master, Diamond Master
ALTER TABLE members ADD COLUMN verified INTEGER;    -- 1 verified, 0 unverified
ALTER TABLE members ADD COLUMN last_purchase TEXT;  -- "Sales Date", YYYY-MM-DD
ALTER TABLE members ADD COLUMN total_pv INTEGER;    -- "Total PV"
ALTER TABLE members ADD COLUMN period_pv INTEGER;   -- "Total Accumulated PV" for the PDF's current period
ALTER TABLE members ADD COLUMN own_period_pv INTEGER; -- "My Accumulated PV" for the same period
