/*
  # Create Data Visualization Software Schema

  1. New Tables
    - `datasets`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `name` (text) - filename of uploaded CSV
      - `data` (jsonb) - parsed CSV data as array of objects
      - `columns` (text[]) - array of column names
      - `row_count` (integer) - number of rows in dataset
      - `upload_date` (timestamptz) - when dataset was uploaded
      - `created_at` (timestamptz)
    
    - `visualizations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `dataset_id` (uuid, references datasets)
      - `title` (text) - user-defined title
      - `chart_type` (text) - bar, line, area, pie, scatter
      - `x_axis` (text) - column name for x-axis
      - `y_axis` (text) - column name for y-axis
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own data
    
  3. Important Notes
    - All data is user-specific
    - JSONB used for flexible CSV data storage
    - Created_at timestamps for tracking
*/

CREATE TABLE IF NOT EXISTS datasets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  data jsonb NOT NULL,
  columns text[] NOT NULL,
  row_count integer NOT NULL DEFAULT 0,
  upload_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS visualizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  dataset_id uuid REFERENCES datasets(id) ON DELETE CASCADE,
  title text NOT NULL,
  chart_type text NOT NULL,
  x_axis text NOT NULL,
  y_axis text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE datasets ENABLE ROW LEVEL SECURITY;
ALTER TABLE visualizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own datasets"
  ON datasets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own datasets"
  ON datasets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own datasets"
  ON datasets FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own datasets"
  ON datasets FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own visualizations"
  ON visualizations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own visualizations"
  ON visualizations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own visualizations"
  ON visualizations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own visualizations"
  ON visualizations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_datasets_user_id ON datasets(user_id);
CREATE INDEX IF NOT EXISTS idx_visualizations_user_id ON visualizations(user_id);
CREATE INDEX IF NOT EXISTS idx_visualizations_dataset_id ON visualizations(dataset_id);