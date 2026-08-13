export interface LithosNavItem {
  id: string;
  label: string;
}

export interface GeologicalStratum {
  depthRange: string;
  name: string;
  rockType: string;
  description: string;
  ageMillionsYears: number;
}
