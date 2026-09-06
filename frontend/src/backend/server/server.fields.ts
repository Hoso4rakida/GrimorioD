export interface Fields {
  id: string;
  type: string;
  field?: string;
  pos: number;
  len: number;
  value?: string;
  actual?: number;
  max?: number;
  color?: string;
}

export type Sheet = Fields[];