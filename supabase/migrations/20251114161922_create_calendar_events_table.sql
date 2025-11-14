/*
  # Create calendar events table

  1. New Tables
    - `events`
      - `id` (uuid, primary key) - Unique identifier for each event
      - `title` (text, required) - Event title
      - `description` (text, optional) - Event description
      - `start_time` (timestamptz, required) - Event start date and time
      - `end_time` (timestamptz, required) - Event end date and time
      - `color` (text, optional) - Event color for visual identification
      - `location` (text, optional) - Event location
      - `all_day` (boolean, default false) - Whether event is all-day
      - `created_at` (timestamptz, default now()) - Creation timestamp
      - `updated_at` (timestamptz, default now()) - Last update timestamp

  2. Security
    - Enable RLS on `events` table
    - Add policy for anyone to read all events (public calendar)
    - Add policy for anyone to create events
    - Add policy for anyone to update events
    - Add policy for anyone to delete events
    
  3. Important Notes
    - This is a simplified public calendar without user authentication
    - All events are accessible to everyone
    - In a production app, you'd want to add user_id and restrict access accordingly
*/

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  color text DEFAULT '#3b82f6',
  location text DEFAULT '',
  all_day boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view events"
  ON events FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create events"
  ON events FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update events"
  ON events FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete events"
  ON events FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS idx_events_start_time ON events(start_time);
CREATE INDEX IF NOT EXISTS idx_events_end_time ON events(end_time);