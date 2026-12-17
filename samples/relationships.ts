// Relationship type utilities

// Gender-specific labels for relationships
// The type is what THEY are to ME, label shows who THEY are based on their gender
const genderLabels: Record<string, { male: string; female: string; neutral: string }> = {
  // Direct family
  PARENT: { male: 'father', female: 'mother', neutral: 'parent' },
  CHILD: { male: 'son', female: 'daughter', neutral: 'child' },
  SPOUSE: { male: 'husband', female: 'wife', neutral: 'spouse' },
  SIBLING: { male: 'brother', female: 'sister', neutral: 'sibling' },

  // Grandparents
  GRANDPARENT: { male: 'grandfather', female: 'grandmother', neutral: 'grandparent' },
  GRANDCHILD: { male: 'grandson', female: 'granddaughter', neutral: 'grandchild' },
  GREAT_GRANDPARENT: { male: 'great-grandfather', female: 'great-grandmother', neutral: 'great-grandparent' },
  GREAT_GRANDCHILD: { male: 'great-grandson', female: 'great-granddaughter', neutral: 'great-grandchild' },

  // Step relations
  STEPPARENT: { male: 'stepfather', female: 'stepmother', neutral: 'stepparent' },
  STEPCHILD: { male: 'stepson', female: 'stepdaughter', neutral: 'stepchild' },
  HALF_SIBLING: { male: 'half-brother', female: 'half-sister', neutral: 'half-sibling' },

  // Adoptive relations
  ADOPTIVE_PARENT: { male: 'adoptive father', female: 'adoptive mother', neutral: 'adoptive parent' },
  ADOPTED_CHILD: { male: 'adopted son', female: 'adopted daughter', neutral: 'adopted child' },

  // Extended family
  UNCLE_AUNT: { male: 'uncle', female: 'aunt', neutral: 'uncle/aunt' },
  NEPHEW_NIECE: { male: 'nephew', female: 'niece', neutral: 'nephew/niece' },
  COUSIN: { male: 'cousin', female: 'cousin', neutral: 'cousin' },

  // In-law relations
  PARENT_IN_LAW: { male: 'father-in-law', female: 'mother-in-law', neutral: 'parent-in-law' },
  CHILD_IN_LAW: { male: 'son-in-law', female: 'daughter-in-law', neutral: 'child-in-law' },
  SIBLING_IN_LAW: { male: 'brother-in-law', female: 'sister-in-law', neutral: 'sibling-in-law' },
  GRANDPARENT_IN_LAW: { male: 'grandfather-in-law', female: 'grandmother-in-law', neutral: 'grandparent-in-law' },
};

// Convert relationship type to display label (what they are TO ME)
// The stored type means "I am X of them", we show "they are Y of me"
// Now supports gender for more specific labels (e.g., "daughter" instead of "child")
export const getRelationshipLabel = (type: string, gender?: string, generationDistance?: number): string => {
  // Handle distant generations for grandparents/grandchildren
  if ((type === 'GRANDPARENT' || type === 'GRANDCHILD') && generationDistance && generationDistance > 1) {
    return getGenerationLabel(type, gender, generationDistance);
  }

  const labels = genderLabels[type];
  if (!labels) {
    return type.toLowerCase().replace('_', ' ');
  }

  if (gender === 'MALE') return labels.male;
  if (gender === 'FEMALE') return labels.female;
  return labels.neutral;
};

/**
 * Get label for distant generations
 * generationDistance: 1 = grandparent, 2 = great-grandparent, 3 = 2nd great-grandparent, etc.
 */
export const getGenerationLabel = (type: string, gender?: string, generationDistance: number = 1): string => {
  const isGrandparent = type === 'GRANDPARENT';

  // Base labels
  const maleBase = isGrandparent ? 'grandfather' : 'grandson';
  const femaleBase = isGrandparent ? 'grandmother' : 'granddaughter';
  const neutralBase = isGrandparent ? 'grandparent' : 'grandchild';

  // Select based on gender
  let base = neutralBase;
  if (gender === 'MALE') base = maleBase;
  else if (gender === 'FEMALE') base = femaleBase;

  // Generation 1 = grandparent (no prefix)
  if (generationDistance === 1) {
    return base;
  }

  // Generation 2 = great-grandparent
  if (generationDistance === 2) {
    return `great-${base}`;
  }

  // Generation 3+ = Nth great-grandparent
  // 3 = 2nd great, 4 = 3rd great, etc.
  const greatNumber = generationDistance - 1;
  const ordinal = getOrdinal(greatNumber);
  return `${ordinal} great-${base}`;
};

/**
 * Get ordinal suffix for number (1st, 2nd, 3rd, etc.)
 */
export const getOrdinal = (n: number): string => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/**
 * Get generation options for UI picker
 * Returns array of { value, label } for generation distance selector
 */
export const getGenerationOptions = (maxGenerations: number = 10): { value: number; label: string }[] => {
  const options = [
    { value: 1, label: 'Grandparent (1 generation)' },
    { value: 2, label: 'Great-Grandparent (2 generations)' },
  ];

  for (let i = 3; i <= maxGenerations; i++) {
    const ordinal = getOrdinal(i - 1);
    options.push({
      value: i,
      label: `${ordinal} Great-Grandparent (${i} generations)`,
    });
  }

  return options;
};

// Relationship types for display/selection (who THEY are TO ME)
// Note: This is NOT currently used - add-family-member.tsx and edit-family-member.tsx have their own RELATION_TYPES
export const RELATIONSHIP_TYPES = [
  // Direct family - labels describe who the new member IS to the current user
  { value: 'PARENT', label: 'Parent (father/mother)', inverseLabel: 'child', category: 'direct' },
  { value: 'CHILD', label: 'Child (son/daughter)', inverseLabel: 'parent', category: 'direct' },
  { value: 'SPOUSE', label: 'Spouse (husband/wife)', inverseLabel: 'spouse', category: 'direct' },
  { value: 'SIBLING', label: 'Sibling (brother/sister)', inverseLabel: 'sibling', category: 'direct' },

  // Grandparents
  { value: 'GRANDPARENT', label: 'I am their Grandparent', inverseLabel: 'grandchild', category: 'grand' },
  { value: 'GRANDCHILD', label: 'I am their Grandchild', inverseLabel: 'grandparent', category: 'grand' },
  { value: 'GREAT_GRANDPARENT', label: 'I am their Great-Grandparent', inverseLabel: 'great-grandchild', category: 'grand' },
  { value: 'GREAT_GRANDCHILD', label: 'I am their Great-Grandchild', inverseLabel: 'great-grandparent', category: 'grand' },

  // Step relations
  { value: 'STEPPARENT', label: 'I am their Stepparent', inverseLabel: 'stepchild', category: 'step' },
  { value: 'STEPCHILD', label: 'I am their Stepchild', inverseLabel: 'stepparent', category: 'step' },
  { value: 'HALF_SIBLING', label: 'I am their Half-Sibling', inverseLabel: 'half-sibling', category: 'step' },

  // Adoptive relations
  { value: 'ADOPTIVE_PARENT', label: 'I am their Adoptive Parent', inverseLabel: 'adopted child', category: 'adoptive' },
  { value: 'ADOPTED_CHILD', label: 'I am their Adopted Child', inverseLabel: 'adoptive parent', category: 'adoptive' },

  // Extended family
  { value: 'UNCLE_AUNT', label: 'I am their Uncle/Aunt', inverseLabel: 'nephew/niece', category: 'extended' },
  { value: 'NEPHEW_NIECE', label: 'I am their Nephew/Niece', inverseLabel: 'uncle/aunt', category: 'extended' },
  { value: 'COUSIN', label: 'I am their Cousin', inverseLabel: 'cousin', category: 'extended' },

  // In-law relations
  { value: 'PARENT_IN_LAW', label: 'I am their Parent-in-Law (mother/father-in-law)', inverseLabel: 'child-in-law', category: 'inlaw' },
  { value: 'CHILD_IN_LAW', label: 'I am their Child-in-Law (daughter/son-in-law)', inverseLabel: 'parent-in-law', category: 'inlaw' },
  { value: 'SIBLING_IN_LAW', label: 'I am their Sibling-in-Law (brother/sister-in-law)', inverseLabel: 'sibling-in-law', category: 'inlaw' },
];
