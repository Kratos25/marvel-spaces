-- Optional sample content so the site isn't empty on first run.
-- Run after schema.sql. Images can be added later from the admin panel.

insert into public.properties
  (slug, title, location, category, configuration, description, price_per_sqft,
   plot_dimensions, area, road_frontage, inclusions, highlights, is_featured, sort_order)
values
  ('godrej-eden-estate', 'Godrej Eden Estate', 'Tamhini Valley, Pune', 'residential_plots', 'Farm plots from 11 Gunta',
   'Own a piece of nature in the scenic landscapes of Tamhini Valley. Discover farm plots surrounded by greenery, mountain views and the tranquillity of the Sahyadris.',
   350, '28m (L) × 29m (W)', '11 Gunta (8,800 SQFT)', '7.5m Internal Road',
   array['Demarcated with concrete boundary stones','Underground electricity connection ready','24/7 Water supply & well conduit','Roadside mango & coconut tree plantation','Internal 7.5m / 9m asphalt road access','Adjoining 2-Acre Resort Club privileges'],
   '[{"title":"Scenic Surroundings","description":"Experience the greenery, hills and natural landscape of Tamhini Valley."},
     {"title":"Farmhouse Lifestyle","description":"Create your own countryside retreat away from the everyday rush."},
     {"title":"Farm Plot Ownership","description":"Explore available plot sizes and find a property that suits your plans."},
     {"title":"Leisure & Nature","description":"Discover the project''s resort and recreational facilities."}]'::jsonb,
   true, 1),
  ('godrej-woodsville', 'Godrej Woodsville', 'Hinjewadi, Pune', 'residential_apartments', 'Luxurious 2BHK & 3BHK',
   'Spacious 2 and 3 BHK homes close to the Hinjewadi IT park.', null, null, null, null, '{}', '[]'::jsonb, true, 2),
  ('godrej-serene', 'Godrej Serene', 'Near Mukai Chowk, Ravet, Pune', 'residential_apartments', 'Luxurious 2BHK & 3BHK',
   'Contemporary apartments with quick access to the Mumbai–Pune expressway.', null, null, null, null, '{}', '[]'::jsonb, true, 3),
  ('godrej-river-royale', 'Godrej River Royale', 'Baner-Mahalunge Road, Pune', 'residential_apartments', 'Luxurious 2BHK & 3BHK',
   'Riverside towers on Baner-Mahalunge Road.', null, null, null, null, '{}', '[]'::jsonb, true, 4)
on conflict (slug) do nothing;

insert into public.sliders (tagline, title, description, sort_order)
values
  ('Your vision. Our spaces.', 'Find your space',
   'Residential plots, apartments, villas and commercial spaces, chosen with care. Replace this sample slide in the admin panel.', 1),
  ('Plots · Homes · Commercial', 'Visit before you decide',
   'Book a site visit and walk the property with our team. Replace this sample slide in the admin panel.', 2);
