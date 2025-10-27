insert into jurisdictions (id, name, code_family, timezone) values
  ('11111111-1111-1111-1111-111111111111', 'Flagstaff', 'IRC 2018', 'America/Phoenix'),
  ('22222222-2222-2222-2222-222222222222', 'Phoenix', 'IRC 2018', 'America/Phoenix'),
  ('33333333-3333-3333-3333-333333333333', 'Sedona', 'IRC 2018', 'America/Phoenix')
on conflict (id) do nothing;

insert into requirements (id, jurisdiction_id, scope, key, title, description, required, validation, department, sort_order, version) values
  ('req-flag-plan', '11111111-1111-1111-1111-111111111111', 'kitchen_remodel', 'plan_scale', 'Scaled floor plan', 'Upload a floor plan showing existing vs new walls at 1/4" scale.', true, '{"required":true}', 'building', 1, 1),
  ('req-flag-site', '11111111-1111-1111-1111-111111111111', 'addition', 'plan_site', 'Stamped site plan', 'Include property lines, setbacks, and north arrow.', true, '{"required":true}', 'zoning', 0, 1),
  ('req-phx-single', '22222222-2222-2222-2222-222222222222', 'service_upgrade', 'electrical_single_line', 'Single-line diagram', 'Provide service upgrade single-line with load calc.', true, '{"required":true}', 'building', 0, 1),
  ('req-phx-manual', '22222222-2222-2222-2222-222222222222', 'hvac_changeout', 'mechanical_manual_jsm', 'Manual J/S/M', 'Upload Manual J/S/M per mechanical code.', true, '{"required":true}', 'mechanical', 1, 1),
  ('req-sedona-plan', '33333333-3333-3333-3333-333333333333', 'kitchen_remodel', 'plan_scale', 'Scaled floor plan', 'Sedona requires scale verification.', true, '{"required":true}', 'building', 1, 1)
on conflict (id) do update set version = excluded.version;
