CREATE TABLE orders(
 ref TEXT PRIMARY KEY NOT NULL,
 uid TEXT NOT NULL,
 email_hash TEXT NOT NULL,
 session_hash TEXT NOT NULL,
 amount INTEGER NOT NULL CHECK(amount=500000),
 mode TEXT NOT NULL CHECK(mode IN ('test','live')),
 state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','paid','issuing','issued','review')),
 tx TEXT UNIQUE,
 invite TEXT,
 expires INTEGER,
 created INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX buyer ON orders(uid,mode,state);
CREATE INDEX cleanup ON orders(state,created);
CREATE TABLE limits(bucket TEXT PRIMARY KEY NOT NULL, hits INTEGER NOT NULL, until INTEGER NOT NULL);
CREATE INDEX expired ON limits(until);
