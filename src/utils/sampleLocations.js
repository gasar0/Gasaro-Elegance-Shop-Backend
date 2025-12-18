// Sample locations for testing - you can add these through the Locations page
export const sampleLocations = [
  // Provinces
  { name: 'Kigali City', code: 'KG', type: 'PROVINCE', parent: null },
  { name: 'Eastern Province', code: 'EP', type: 'PROVINCE', parent: null },
  { name: 'Western Province', code: 'WP', type: 'PROVINCE', parent: null },
  
  // Districts under Kigali City
  { name: 'Gasabo', code: 'GS', type: 'DISTRICT', parentName: 'Kigali City' },
  { name: 'Kicukiro', code: 'KC', type: 'DISTRICT', parentName: 'Kigali City' },
  { name: 'Nyarugenge', code: 'NY', type: 'DISTRICT', parentName: 'Kigali City' },
  
  // Sectors under Gasabo
  { name: 'Kimironko', code: 'KMR', type: 'SECTOR', parentName: 'Gasabo' },
  { name: 'Remera', code: 'RMR', type: 'SECTOR', parentName: 'Gasabo' },
  
  // Cells under Kimironko
  { name: 'Kibagabaga', code: 'KBG', type: 'CELL', parentName: 'Kimironko' },
  { name: 'Nyarutarama', code: 'NYR', type: 'CELL', parentName: 'Kimironko' },
  
  // Villages under Kibagabaga
  { name: 'Kibagabaga A', code: 'KBGA', type: 'VILLAGE', parentName: 'Kibagabaga' },
  { name: 'Kibagabaga B', code: 'KBGB', type: 'VILLAGE', parentName: 'Kibagabaga' },
];

// Instructions for adding locations:
// 1. Go to Locations page
// 2. Add provinces first (no parent required)
// 3. Add districts under provinces
// 4. Add sectors under districts
// 5. Add cells under sectors
// 6. Add villages under cells