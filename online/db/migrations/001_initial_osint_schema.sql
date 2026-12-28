BEGIN;

CREATE TABLE IF NOT EXISTS schema_migrations (
  version         varchar(80) PRIMARY KEY,
  checksum        char(64) NOT NULL,
  applied_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sources (
  id                varchar(120) PRIMARY KEY,
  name              varchar(200) NOT NULL,
  homepage_url      text,
  feed_url          text,
  language          varchar(8) NOT NULL DEFAULT 'und',
  country_code      char(2),
  region_codes      text[] NOT NULL DEFAULT '{}',
  publisher_group   varchar(160) NOT NULL,
  source_class      varchar(40) NOT NULL DEFAULT 'unknown',
  enabled           boolean NOT NULL DEFAULT false,
  validation_status varchar(40) NOT NULL DEFAULT 'candidate',
  last_checked_at   timestamptz,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT sources_validation_status_check
    CHECK (validation_status IN ('existing', 'candidate', 'verified', 'unavailable', 'feed_url_required')),
  CONSTRAINT sources_language_check
    CHECK (language IN ('fr', 'en', 'ar', 'so', 'am', 'sw', 'und'))
);

CREATE TABLE IF NOT EXISTS publications (
  id                varchar(100) PRIMARY KEY,
  source_id         varchar(120) NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
  publisher_group   varchar(160) NOT NULL,
  source_class      varchar(40) NOT NULL DEFAULT 'unknown',
  url               text NOT NULL,
  canonical_url     text NOT NULL,
  title             text NOT NULL,
  summary           text,
  published_at      timestamptz,
  collected_at      timestamptz NOT NULL DEFAULT now(),
  language          varchar(8) NOT NULL DEFAULT 'und',
  countries         text[] NOT NULL DEFAULT '{}',
  topics            text[] NOT NULL DEFAULT '{}',
  content_type      varchar(24) NOT NULL DEFAULT 'article',
  raw_hash          varchar(80) NOT NULL,
  content_hash      char(64),
  collection_method varchar(24) NOT NULL DEFAULT 'rss',
  access_status     varchar(24) NOT NULL DEFAULT 'public',
  date_quality      varchar(32) NOT NULL DEFAULT 'missing_or_invalid',
  created_at        timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT publications_url_scheme_check
    CHECK (url ~* '^https?://'),
  CONSTRAINT publications_canonical_url_scheme_check
    CHECK (canonical_url ~* '^https?://'),
  CONSTRAINT publications_content_type_check
    CHECK (content_type IN ('article', 'communique', 'rapport', 'post_public', 'autre')),
  CONSTRAINT publications_collection_method_check
    CHECK (collection_method IN ('rss', 'api', 'html_public', 'import_manuel')),
  CONSTRAINT publications_access_status_check
    CHECK (access_status IN ('public', 'authorized', 'restricted_not_collected')),
  CONSTRAINT publications_language_check
    CHECK (language IN ('fr', 'en', 'ar', 'so', 'am', 'sw', 'und'))
);

CREATE UNIQUE INDEX IF NOT EXISTS publications_source_canonical_url_uq
  ON publications(source_id, canonical_url);
CREATE INDEX IF NOT EXISTS publications_published_at_idx
  ON publications(published_at DESC);
CREATE INDEX IF NOT EXISTS publications_collected_at_idx
  ON publications(collected_at DESC);
CREATE INDEX IF NOT EXISTS publications_countries_gin_idx
  ON publications USING gin(countries);
CREATE INDEX IF NOT EXISTS publications_topics_gin_idx
  ON publications USING gin(topics);
CREATE INDEX IF NOT EXISTS publications_publisher_group_idx
  ON publications(publisher_group);

CREATE TABLE IF NOT EXISTS entities (
  id             varchar(100) PRIMARY KEY,
  canonical_name varchar(200) NOT NULL,
  entity_type    varchar(32) NOT NULL,
  aliases        text[] NOT NULL DEFAULT '{}',
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT entities_type_check
    CHECK (entity_type IN ('country', 'organization', 'geographic_area', 'infrastructure', 'location'))
);

CREATE TABLE IF NOT EXISTS publication_entities (
  publication_id varchar(100) NOT NULL REFERENCES publications(id) ON DELETE CASCADE,
  entity_id      varchar(100) NOT NULL REFERENCES entities(id) ON DELETE RESTRICT,
  match_method   varchar(24) NOT NULL DEFAULT 'alias',
  confidence     numeric(5,4),
  created_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (publication_id, entity_id),
  CONSTRAINT publication_entities_confidence_check
    CHECK (confidence IS NULL OR (confidence >= 0 AND confidence <= 1))
);

CREATE TABLE IF NOT EXISTS events (
  id                   varchar(100) PRIMARY KEY,
  summary              text NOT NULL,
  status               varchar(40) NOT NULL DEFAULT 'candidate_requires_human_review',
  corroboration_status varchar(48) NOT NULL DEFAULT 'not_assessed',
  first_reported_at    timestamptz,
  last_updated_at      timestamptz NOT NULL DEFAULT now(),
  created_at           timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT events_status_check
    CHECK (status IN ('candidate_requires_human_review', 'reviewed', 'archived')),
  CONSTRAINT events_corroboration_check
    CHECK (corroboration_status IN ('not_assessed', 'single_editorial_group', 'multiple_editorial_groups_unverified'))
);

CREATE TABLE IF NOT EXISTS event_publications (
  event_id        varchar(100) NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  publication_id  varchar(100) NOT NULL REFERENCES publications(id) ON DELETE CASCADE,
  relation_type   varchar(32) NOT NULL DEFAULT 'related_candidate',
  similarity_score numeric(5,4),
  created_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (event_id, publication_id),
  CONSTRAINT event_publications_relation_check
    CHECK (relation_type IN ('primary_report', 'corroborating_candidate', 'related_candidate')),
  CONSTRAINT event_publications_similarity_check
    CHECK (similarity_score IS NULL OR (similarity_score >= 0 AND similarity_score <= 1))
);

CREATE TABLE IF NOT EXISTS contradiction_candidates (
  id                     varchar(100) PRIMARY KEY,
  event_id               varchar(100) REFERENCES events(id) ON DELETE SET NULL,
  left_publication_id    varchar(100) NOT NULL REFERENCES publications(id) ON DELETE CASCADE,
  right_publication_id   varchar(100) NOT NULL REFERENCES publications(id) ON DELETE CASCADE,
  similarity_score       numeric(5,4),
  review_status          varchar(40) NOT NULL DEFAULT 'requires_human_review',
  explanation            text,
  reviewed_at            timestamptz,
  created_at             timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contradiction_distinct_publications_check
    CHECK (left_publication_id <> right_publication_id),
  CONSTRAINT contradiction_review_status_check
    CHECK (review_status IN ('requires_human_review', 'confirmed_contradiction', 'not_a_contradiction', 'unresolved')),
  CONSTRAINT contradiction_similarity_check
    CHECK (similarity_score IS NULL OR (similarity_score >= 0 AND similarity_score <= 1))
);

CREATE TABLE IF NOT EXISTS analysis_notes (
  id             varchar(100) PRIMARY KEY,
  event_id       varchar(100) REFERENCES events(id) ON DELETE SET NULL,
  note_type      varchar(32) NOT NULL DEFAULT 'preliminary',
  model_name     varchar(120),
  content_json   jsonb NOT NULL,
  source_refs    jsonb NOT NULL DEFAULT '[]'::jsonb,
  requires_review boolean NOT NULL DEFAULT true,
  created_at     timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT analysis_notes_type_check
    CHECK (note_type IN ('preliminary', 'daily_brief', 'event_brief', 'manual_review'))
);

CREATE INDEX IF NOT EXISTS event_publications_publication_idx
  ON event_publications(publication_id);
CREATE INDEX IF NOT EXISTS contradiction_candidates_event_idx
  ON contradiction_candidates(event_id);
CREATE INDEX IF NOT EXISTS contradiction_candidates_status_idx
  ON contradiction_candidates(review_status);
CREATE INDEX IF NOT EXISTS analysis_notes_event_created_idx
  ON analysis_notes(event_id, created_at DESC);

COMMIT;
