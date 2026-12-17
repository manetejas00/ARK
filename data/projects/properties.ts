import records from "./properties.json";

/** Current property details. Edit data/projects/properties.json, then the pages read this file. */
export const propertyRecords = records.properties;

for (const record of propertyRecords) {
  // const rooms = record.floorPlan?.floors?.[0]?.rooms;
  if (!record.unit) throw new Error(`Property record ${record.slug} is missing unit details`);
}
