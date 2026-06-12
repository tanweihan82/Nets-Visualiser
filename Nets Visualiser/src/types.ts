/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Direction = 'N' | 'S' | 'E' | 'W';

export interface NetNode {
  id: number; // Unique identifier for the face (e.g. 0 to 5)
  dir?: Direction; // Direction of attachment to its parent node
  label: string; // Target face representation, e.g., 'Bottom', 'Top', 'Left', etc.
  color: string; // Background color for the face
  diceValue: number; // Face value for dice/numerical representation
  children: NetNode[];
  
  // Custom geometric attributes to support Cuboid, Prism, and Pyramid
  faceType?: 'square' | 'rectangle' | 'triangle';
  clipPathType?: 'north' | 'south' | 'east' | 'west' | 'none'; // Triangular orientation pointer
  widthMult?: number; // width factor relative to base unit L (default 1.0)
  heightMult?: number; // height factor relative to base unit L (default 1.0)
  foldFactor?: number; // fold multiplier factor (default 1.0 for 90 degrees, e.g. 0.667 for 60 degrees)
}

export type SolidType = 'cube' | 'cuboid' | 'prism' | 'pyramid';

export interface SolidNet {
  id: number;
  solidType: SolidType;
  name: string;
  type: string; // sub-group categorization (e.g. '1-4-1' or 'T-Net')
  description: string;
  gridWidth: number;
  gridHeight: number;
  tree: NetNode;
  isValid: boolean; // false for mock/invalid quiz nets
  overlapMessage?: string; // explanation if it's an invalid net
}

export interface QuizQuestion {
  id: number;
  solidType: SolidType;
  net: SolidNet;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}
