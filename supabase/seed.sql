-- Seed initial 13 alert categories for WahanAlert (Patna pilot)
INSERT INTO public.alert_categories (slug, name, description, default_report_type, icon_name, color_hex, sort_order)
VALUES
  ('road-accident', 'Road Accident', 'Collision, crash, or vehicle accident', 'emergency', 'car-crash', '#dc2626', 1),
  ('fire-emergency', 'Fire Emergency', 'Fire or smoke incident', 'emergency', 'flame', '#ea580c', 2),
  ('medical-emergency', 'Medical Emergency', 'Medical incident requiring urgent help', 'emergency', 'heart-pulse', '#e11d48', 3),
  ('dangerous-driving', 'Dangerous Driving', 'Report of an immediate road-safety hazard', 'emergency', 'alert-octagon', '#d97706', 4),
  ('wrong-parking', 'Wrong Parking', 'Vehicle blocking a road, gate, or entrance', 'civic', 'parking-square-off', '#2563eb', 5),
  ('road-blockage', 'Road Blockage', 'Construction, fallen tree, debris, or other obstacle', 'civic', 'construction', '#ca8a04', 6),
  ('vehicle-breakdown', 'Vehicle Breakdown', 'Vehicle stopped in a hazardous road position', 'civic', 'wrench', '#4f46e5', 7),
  ('road-damage', 'Road Damage', 'Pothole, damaged road, or open drain', 'civic', 'triangle-alert', '#9333ea', 8),
  ('waterlogging', 'Waterlogging', 'Flooded road or drainage issue', 'civic', 'cloud-rain', '#0284c7', 9),
  ('traffic-signal', 'Traffic Signal Not Working', 'Defective or inactive traffic signal', 'civic', 'traffic-cone', '#d97706', 10),
  ('streetlight', 'Streetlight Not Working', 'Broken or inactive streetlight', 'civic', 'lightbulb-off', '#475569', 11),
  ('public-safety', 'Public Safety', 'Other public-safety issue', 'civic', 'shield-alert', '#0f766e', 12),
  ('other', 'Other', 'Issues not covered by the listed categories', 'civic', 'info', '#64748b', 13)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  default_report_type = EXCLUDED.default_report_type,
  icon_name = EXCLUDED.icon_name,
  color_hex = EXCLUDED.color_hex,
  sort_order = EXCLUDED.sort_order;
