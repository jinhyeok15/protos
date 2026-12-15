export interface Role {
  name: string;
  description: string;
  body: string;
  source: string;
}

// Skill files as [path, text] pairs.
export type Skill = [string, string];

// Returns the generated files of one tool as a path-to-text map.
export type Generate = (input: {
  roles: Role[];
  skills: Skill[];
}) => Record<string, string>;
