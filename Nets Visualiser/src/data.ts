/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SolidNet, NetNode, QuizQuestion } from './types';

// Standard colors for the physical cube and solid faces
export const FACE_COLORS = {
  Bottom: '#475569',   // Slate Gray (Base face)
  Top: '#8b5cf6',      // Amethyst Purple
  Left: '#10b981',     // Emerald Green
  Right: '#f59e0b',    // Orange Amber
  Front: '#0ea5e9',    // Sky Blue
  Back: '#f43f5e',     // Rose Crimson
  TriangleA: '#ec4899', // Hot Pink
  TriangleB: '#06b6d4'  // Bright Teal
};

export const FACE_DICE_VALUES = {
  Bottom: 1,
  Top: 6,
  Left: 3,
  Right: 4,
  Front: 2,
  Back: 5
};

export const SOLID_NETS: SolidNet[] = [
  // ==================== CUBE NETS (1 TO 14) ====================
  {
    id: 1,
    solidType: "cube",
    isValid: true,
    name: "1-4-1 Net (Pattern 1 - Uppercase T)",
    type: "1-4-1",
    description: "The most famous cube net. It features a horizontal strip of four faces with one face attached on the top and one on the bottom of the second column.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 2, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] },
        { id: 3, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: FACE_DICE_VALUES.Left, children: [] },
        { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
          { id: 5, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
        ] }
      ]
    }
  },
  {
    id: 2,
    solidType: "cube",
    isValid: true,
    name: "1-4-1 Net (Pattern 2 - Uppercase T)",
    type: "1-4-1",
    description: "Similar to the Latin Cross, but the bottom cap is shifted right by one column, attaching to the Right face.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 2, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: FACE_DICE_VALUES.Left, children: [] },
        { id: 3, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
          { id: 4, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] },
          { id: 5, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
        ] }
      ]
    }
  },
  {
    id: 3,
    solidType: "cube",
    isValid: true,
    name: "1-4-1 Net (Pattern 3 - Uppercase T)",
    type: "1-4-1",
    description: "The bottom cap is shifted all the way to the right edge of the horizontal strip.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 2, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: FACE_DICE_VALUES.Left, children: [] },
        { id: 3, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
          { id: 4, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [
            { id: 5, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] }
          ] }
        ] }
      ]
    }
  },
  {
    id: 4,
    solidType: "cube",
    isValid: true,
    name: "1-4-1 Net (Pattern 4 - Uppercase T)",
    type: "1-4-1",
    description: "The top cap is on the first column, and the bottom cap is on the first column. This forms a symmetrical shape with wings on the same side.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 1,
      label: 'Left',
      color: FACE_COLORS.Left,
      diceValue: FACE_DICE_VALUES.Left,
      children: [
        { id: 0, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 2, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] },
        { id: 3, dir: 'E', label: 'Bottom', color: FACE_COLORS.Bottom, diceValue: FACE_DICE_VALUES.Bottom, children: [
          { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
            { id: 5, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
          ] }
        ] }
      ]
    }
  },
  {
    id: 5,
    solidType: "cube",
    isValid: true,
    name: "1-4-1 Net (Pattern 1 - Lowercase t)",
    type: "1-4-1",
    description: "The top cap is attached at column 1, and the bottom cap is attached at column 2 (making them offset).",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 1,
      label: 'Left',
      color: FACE_COLORS.Left,
      diceValue: FACE_DICE_VALUES.Left,
      children: [
        { id: 0, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 2, dir: 'E', label: 'Bottom', color: FACE_COLORS.Bottom, diceValue: FACE_DICE_VALUES.Bottom, children: [
          { id: 3, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] },
          { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
            { id: 5, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
          ] }
        ] }
      ]
    }
  },
  {
    id: 6,
    solidType: "cube",
    isValid: true,
    name: "1-4-1 Net (Pattern 2 - Lowercase t)",
    type: "1-4-1",
    description: "The top cap is attached at column 1, and the bottom cap is attached at column 4, creating the maximum gap between caps.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 1,
      label: 'Left',
      color: FACE_COLORS.Left,
      diceValue: FACE_DICE_VALUES.Left,
      children: [
        { id: 0, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 2, dir: 'E', label: 'Bottom', color: FACE_COLORS.Bottom, diceValue: FACE_DICE_VALUES.Bottom, children: [
          { id: 3, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
            { id: 4, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [
              { id: 5, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] }
            ] }
          ] }
        ] }
      ]
    }
  },
  {
    id: 7,
    solidType: "cube",
    isValid: true,
    name: "1-3-2 Net (Pattern 1)",
    type: "1-3-2",
    description: "A 1-3-2 net consisting of a vertical row of three faces, with two faces attached on the left and one on the right.",
    gridWidth: 3,
    gridHeight: 4,
    tree: {
      id: 1,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { 
          id: 5, 
          dir: 'S', 
          label: 'Front', 
          color: FACE_COLORS.Front, 
          diceValue: FACE_DICE_VALUES.Front, 
          children: [
            { id: 2, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [] }
          ] 
        },
        { 
          id: 3, 
          dir: 'N', 
          label: 'Back', 
          color: FACE_COLORS.Back, 
          diceValue: FACE_DICE_VALUES.Back, 
          children: [
            { 
              id: 0, 
              dir: 'W', 
              label: 'Left', 
              color: FACE_COLORS.Left, 
              diceValue: FACE_DICE_VALUES.Left, 
              children: [
                { id: 4, dir: 'N', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
              ] 
            }
          ] 
        }
      ]
    }
  },
  {
    id: 8,
    solidType: "cube",
    isValid: true,
    name: "1-3-2 Net (Pattern 2)",
    type: "1-3-2",
    description: "A variation of the 1-3-2 net where the rightmost face is shifted to be attached to the top-most face of the 3-column strip.",
    gridWidth: 3,
    gridHeight: 4,
    tree: {
      id: 1,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 5, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] },
        { 
          id: 3, 
          dir: 'N', 
          label: 'Back', 
          color: FACE_COLORS.Back, 
          diceValue: FACE_DICE_VALUES.Back, 
          children: [
            { id: 2, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [] },
            { 
              id: 0, 
              dir: 'W', 
              label: 'Left', 
              color: FACE_COLORS.Left, 
              diceValue: FACE_DICE_VALUES.Left, 
              children: [
                { id: 4, dir: 'N', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
              ] 
            }
          ] 
        }
      ]
    }
  },
  {
    id: 9,
    solidType: "cube",
    isValid: true,
    name: "1-3-2 Net (Pattern 3)",
    type: "1-3-2",
    description: "A zig-zag variation of the 1-3-2 net with the single rightward face attached to the middle face of the 3-column strip.",
    gridWidth: 3,
    gridHeight: 4,
    tree: {
      id: 1,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 5, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] },
        { id: 2, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [] },
        { 
          id: 3, 
          dir: 'N', 
          label: 'Back', 
          color: FACE_COLORS.Back, 
          diceValue: FACE_DICE_VALUES.Back, 
          children: [
            { 
              id: 0, 
              dir: 'W', 
              label: 'Left', 
              color: FACE_COLORS.Left, 
              diceValue: FACE_DICE_VALUES.Left, 
              children: [
                { id: 4, dir: 'N', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
              ] 
            }
          ] 
        }
      ]
    }
  },
  {
    id: 10,
    solidType: "cube",
    isValid: true,
    name: "2-2-2 Net (Pattern 1)",
    type: "2-2-2",
    description: "An elegant staircase shape. It features three stairs of two blocks each, cascading vertically.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 2,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [
          { id: 0, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: FACE_DICE_VALUES.Left, children: [] }
        ] },
        { id: 3, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
          { id: 4, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [
            { id: 5, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
          ] }
        ] }
      ]
    }
  },
  {
    id: 11,
    solidType: "cube",
    isValid: true,
    name: "3-3 Net (Pattern 1)",
    type: "3-3",
    description: "Consists of two interlocked rows of three faces. Only one such combination forms a valid cube net without overlap.",
    gridWidth: 5,
    gridHeight: 2,
    tree: {
      id: 1,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { 
          id: 0, 
          dir: 'W', 
          label: 'Left', 
          color: FACE_COLORS.Left, 
          diceValue: FACE_DICE_VALUES.Left, 
          children: [
            { id: 4, dir: 'W', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
          ] 
        },
        { 
          id: 3, 
          dir: 'N', 
          label: 'Back', 
          color: FACE_COLORS.Back, 
          diceValue: FACE_DICE_VALUES.Back, 
          children: [
            { 
              id: 2, 
              dir: 'E', 
              label: 'Right', 
              color: FACE_COLORS.Right, 
              diceValue: FACE_DICE_VALUES.Right, 
              children: [
                { id: 5, dir: 'E', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [] }
              ] 
            }
          ] 
        }
      ]
    }
  },

  // ==================== CUBE FALSE/INVALID NETS FOR QUIZ ====================
  {
    id: 15,
    solidType: "cube",
    isValid: false,
    name: "Overlap T-Net (Two Tops)",
    type: "Invalid",
    description: "An look-alike cross net but has two Purple Top flaps attached, which overlap during folding and leaves one side open.",
    gridWidth: 4,
    gridHeight: 3,
    overlapMessage: "Watch closely! The two purple faces (both labeled Top) meet and overlap in 3D, which means the front side is left completely open!",
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [] },
        { id: 3, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: FACE_DICE_VALUES.Left, children: [
          { id: 5, dir: 'N', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
        ] },
        { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: FACE_DICE_VALUES.Right, children: [
          { id: 151, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [] }
        ] }
      ]
    }
  },
  {
    id: 16,
    solidType: "cube",
    isValid: false,
    name: "Linear 5-Strip Overlap",
    type: "Invalid",
    description: "A long flat line of five squares with one cap. A cube only has four sides in a central loop, so this overlaps.",
    gridWidth: 5,
    gridHeight: 2,
    overlapMessage: "A cube only takes 4 faces to wrap a horizontal band. This strip has 5 squares, causing Face 1 and Face 5 to overlap, leaving the whole bottom side open!",
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: FACE_DICE_VALUES.Bottom,
      children: [
        { id: 1, dir: 'E', label: 'Back', color: FACE_COLORS.Back, diceValue: FACE_DICE_VALUES.Back, children: [
          { id: 2, dir: 'E', label: 'Top', color: FACE_COLORS.Top, diceValue: FACE_DICE_VALUES.Top, children: [
            { id: 3, dir: 'E', label: 'Front', color: FACE_COLORS.Front, diceValue: FACE_DICE_VALUES.Front, children: [
              { id: 4, dir: 'E', label: 'Bottom', color: FACE_COLORS.Bottom, diceValue: 1, children: [] }
            ] }
          ] }
        ] },
        { id: 5, dir: 'N', label: 'Left', color: FACE_COLORS.Left, diceValue: FACE_DICE_VALUES.Left, children: [] }
      ]
    }
  },

  // ==================== CUBOID NETS (17 TO 19) ====================
  {
    id: 201,
    solidType: "cuboid",
    isValid: true,
    name: "Classic Rectangular Cross",
    type: "T-Net",
    description: "A standard T-shaped net utilizing rectangles designed to form a complete 3D cuboid with matching edges.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'rectangle',
      widthMult: 1.0,
      heightMult: 0.7,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: 5, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.4, children: [
          { id: 5, dir: 'N', label: 'Top', color: FACE_COLORS.Top, diceValue: 6, faceType: 'rectangle', widthMult: 1.0, heightMult: 0.7, children: [] }
        ] },
        { id: 2, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: 2, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.4, children: [] },
        { id: 3, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: 3, faceType: 'rectangle', widthMult: 1.4, heightMult: 0.7, children: [] },
        { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: 4, faceType: 'rectangle', widthMult: 1.4, heightMult: 0.7, children: [] }
      ]
    }
  },
  {
    id: 202,
    solidType: "cuboid",
    isValid: true,
    name: "Shifted Cap Cuboid Net",
    type: "Shifted",
    description: "An elegant alternative layout where the Right wing is shifted to attach onto the Side face.",
    gridWidth: 4,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'rectangle',
      widthMult: 1.0,
      heightMult: 0.7,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: 5, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.4, children: [] },
        { id: 2, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: 2, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.4, children: [
          { id: 3, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: 3, faceType: 'rectangle', widthMult: 0.7, heightMult: 1.4, children: [] },
          { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: 4, faceType: 'rectangle', widthMult: 0.7, heightMult: 1.4, children: [
            { id: 5, dir: 'S', label: 'Top', color: FACE_COLORS.Top, diceValue: 6, faceType: 'rectangle', widthMult: 0.7, heightMult: 1.0, children: [] }
          ] }
        ] }
      ]
    }
  },
  {
    id: 203,
    solidType: "cuboid",
    isValid: false,
    name: "Mismatch Wing Cuboid",
    type: "Invalid",
    description: "The side caps are squares, but the wrapping face is a long rectangle. The edges do not match, leaving holes.",
    gridWidth: 4,
    gridHeight: 3,
    overlapMessage: "Oh no! Watch the folding action: the side rectangular flaps have the incorrect lengths. They leave large open cracks and overlap with the top face!",
    tree: {
      id: 0,
      label: 'Bottom',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'rectangle',
      widthMult: 1.0,
      heightMult: 0.7,
      children: [
        { id: 1, dir: 'N', label: 'Back', color: FACE_COLORS.Back, diceValue: 5, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.4, children: [
          { id: 5, dir: 'N', label: 'Top', color: FACE_COLORS.Top, diceValue: 6, faceType: 'rectangle', widthMult: 1.0, heightMult: 0.7, children: [] }
        ] },
        { id: 2, dir: 'S', label: 'Front', color: FACE_COLORS.Front, diceValue: 2, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.4, children: [] },
        // Side wings have wrong dimensions (1.0 x 1.0 instead of 0.7 x 1.4!)
        { id: 3, dir: 'W', label: 'Left', color: FACE_COLORS.Left, diceValue: 3, faceType: 'square', widthMult: 1.0, heightMult: 1.0, children: [] },
        { id: 4, dir: 'E', label: 'Right', color: FACE_COLORS.Right, diceValue: 4, faceType: 'square', widthMult: 1.0, heightMult: 1.0, children: [] }
      ]
    }
  },

  // ==================== TRIANGULAR PRISM NETS (20 TO 22) ====================
  {
    id: 301,
    solidType: "prism",
    isValid: true,
    name: "Standard Tent Net",
    type: "Band-Net",
    description: "A central line of three rectangles representing the bottom and sides, with two triangles folding up to form the caps.",
    gridWidth: 3,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Base Rect',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'rectangle',
      widthMult: 1.0,
      heightMult: 1.0,
      children: [
        { id: 1, dir: 'N', label: 'Side Rect A', color: FACE_COLORS.Left, diceValue: 2, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.0, foldFactor: 1.333, children: [] },
        { id: 2, dir: 'S', label: 'Side Rect B', color: FACE_COLORS.Right, diceValue: 3, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.0, foldFactor: 1.333, children: [] },
        { 
          id: 3, 
          dir: 'W', 
          label: 'Left Tri', 
          color: FACE_COLORS.TriangleA, 
          diceValue: 4, 
          faceType: 'triangle', 
          clipPathType: 'west',
          widthMult: 0.866, 
          heightMult: 1.0, 
          foldFactor: 1.0, 
          children: [] 
        },
        { 
          id: 4, 
          dir: 'E', 
          label: 'Right Tri', 
          color: FACE_COLORS.TriangleB, 
          diceValue: 5, 
          faceType: 'triangle', 
          clipPathType: 'east',
          widthMult: 0.866, 
          heightMult: 1.0, 
          foldFactor: 1.0, 
          children: [] 
        }
      ]
    }
  },
  {
    id: 302,
    solidType: "prism",
    isValid: true,
    name: "Offset Cap Tent Net",
    type: "Offset",
    description: "An alternative prism net where the triangular caps are attached to different rectangular faces of the loop.",
    gridWidth: 3,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Base Rect',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'rectangle',
      widthMult: 1.0,
      heightMult: 1.0,
      children: [
        { id: 1, dir: 'N', label: 'Side Rect A', color: FACE_COLORS.Left, diceValue: 2, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.0, foldFactor: 1.333, children: [
          { 
            id: 3, 
            dir: 'W', 
            label: 'Left Tri', 
            color: FACE_COLORS.TriangleA, 
            diceValue: 4, 
            faceType: 'triangle', 
            clipPathType: 'west',
            widthMult: 0.866, 
            heightMult: 1.0, 
            foldFactor: 1.0, 
            children: [] 
          }
        ] },
        { id: 2, dir: 'S', label: 'Side Rect B', color: FACE_COLORS.Right, diceValue: 3, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.0, foldFactor: 1.333, children: [
          { 
            id: 4, 
            dir: 'E', 
            label: 'Right Tri', 
            color: FACE_COLORS.TriangleB, 
            diceValue: 5, 
            faceType: 'triangle', 
            clipPathType: 'east',
            widthMult: 0.866, 
            heightMult: 1.0, 
            foldFactor: 1.0, 
            children: [] 
          }
        ] }
      ]
    }
  },
  {
    id: 303,
    solidType: "prism",
    isValid: false,
    name: "Double Cap Same Side Overlap",
    type: "Invalid",
    description: "Both triangular caps are on the right hand side of the rectangular base. They will fold and bump into each other.",
    gridWidth: 3,
    gridHeight: 3,
    overlapMessage: "Look closely at the folding animation: both triangular caps are attached on the right side. When folded, they overlap on the right end, leaving the left side completely open!",
    tree: {
      id: 0,
      label: 'Base Rect',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'rectangle',
      widthMult: 1.0,
      heightMult: 1.0,
      children: [
        { id: 1, dir: 'N', label: 'Side Rect A', color: FACE_COLORS.Left, diceValue: 2, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.0, foldFactor: 1.333, children: [] },
        { id: 2, dir: 'S', label: 'Side Rect B', color: FACE_COLORS.Right, diceValue: 3, faceType: 'rectangle', widthMult: 1.0, heightMult: 1.0, foldFactor: 1.333, children: [] },
        // Two triangles are placed East!
        { 
          id: 3, 
          dir: 'E', 
          label: 'Right Tri 1', 
          color: FACE_COLORS.TriangleA, 
          diceValue: 4, 
          faceType: 'triangle', 
          clipPathType: 'east',
          widthMult: 0.866, 
          heightMult: 1.0, 
          foldFactor: 1.0, 
          children: [] 
        },
        { 
          id: 4, 
          dir: 'NE' as any, // Attach trick
          label: 'Right Tri 2', 
          color: FACE_COLORS.TriangleB, 
          diceValue: 5, 
          faceType: 'triangle', 
          clipPathType: 'east',
          widthMult: 0.866, 
          heightMult: 1.0, 
          foldFactor: 1.0, 
          children: [] 
        }
      ]
    }
  },

  // ==================== PYRAMID NETS ====================
  {
    id: 401,
    solidType: "pyramid",
    isValid: true,
    name: "Classic Star Pyramid",
    type: "Star",
    description: "A perfect star layout where four triangular side faces attach directly to the central square base.",
    gridWidth: 3,
    gridHeight: 3,
    tree: {
      id: 0,
      label: 'Square Base',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'square',
      widthMult: 1.0,
      heightMult: 1.0,
      children: [
        { id: 1, dir: 'N', label: 'North Tri', color: FACE_COLORS.Front, diceValue: 2, faceType: 'triangle', clipPathType: 'north', widthMult: 1.0, heightMult: 0.866, foldFactor: 1.392, children: [] },
        { id: 2, dir: 'S', label: 'South Tri', color: FACE_COLORS.Back, diceValue: 3, faceType: 'triangle', clipPathType: 'south', widthMult: 1.0, heightMult: 0.866, foldFactor: 1.392, children: [] },
        { id: 3, dir: 'W', label: 'West Tri', color: FACE_COLORS.Left, diceValue: 4, faceType: 'triangle', clipPathType: 'west', widthMult: 0.866, heightMult: 1.0, foldFactor: 1.392, children: [] },
        { id: 4, dir: 'E', label: 'East Tri', color: FACE_COLORS.Right, diceValue: 5, faceType: 'triangle', clipPathType: 'east', widthMult: 0.866, heightMult: 1.0, foldFactor: 1.392, children: [] }
      ]
    }
  },

  {
    id: 403,
    solidType: "pyramid",
    isValid: false,
    name: "Double Side Overlap",
    type: "Invalid",
    description: "Built with two triangular flaps attached to the south side. They fold into each other, leaving the north open.",
    gridWidth: 3,
    gridHeight: 3,
    overlapMessage: "Watch: because two triangles are dangling from the south edge together, they stand on top of each other when folded. This leaves the opposite North side of the pyramid completely open!",
    tree: {
      id: 0,
      label: 'Square Base',
      color: FACE_COLORS.Bottom,
      diceValue: 1,
      faceType: 'square',
      widthMult: 1.0,
      heightMult: 1.0,
      children: [
        { id: 1, dir: 'W', label: 'West Tri', color: FACE_COLORS.Left, diceValue: 4, faceType: 'triangle', clipPathType: 'west', widthMult: 0.866, heightMult: 1.0, foldFactor: 1.392, children: [] },
        { id: 2, dir: 'E', label: 'East Tri', color: FACE_COLORS.Right, diceValue: 5, faceType: 'triangle', clipPathType: 'east', widthMult: 0.866, heightMult: 1.0, foldFactor: 1.392, children: [] },
        // Two South triangles attached
        { id: 3, dir: 'S', label: 'South Tri 1', color: FACE_COLORS.Back, diceValue: 3, faceType: 'triangle', clipPathType: 'south', widthMult: 1.0, heightMult: 0.866, foldFactor: 1.392, children: [] },
        { id: 4, dir: 'S', label: 'South Tri 2', color: FACE_COLORS.Front, diceValue: 2, faceType: 'triangle', clipPathType: 'south', widthMult: 1.0, heightMult: 0.866, foldFactor: 1.392, children: [] }
      ]
    }
  }
];

// Re-export CUBE_NETS for absolute backwards compliance in other files
export const CUBE_NETS = SOLID_NETS.filter(n => n.solidType === 'cube');

// Helper to calculate absolute positions from tree coordinates
export interface FlatFaceInfo {
  id: number;
  label: string;
  x: number;
  y: number;
  color: string;
  faceType?: 'square' | 'rectangle' | 'triangle';
  clipPathType?: 'north' | 'south' | 'east' | 'west' | 'none';
  widthMult: number;
  heightMult: number;
  logicalX: number;
  logicalY: number;
}

export function getFlatFaces(node: NetNode, x = 0, y = 0, lx = 0, ly = 0): FlatFaceInfo[] {
  const wMult = node.widthMult !== undefined ? node.widthMult : 1.0;
  const hMult = node.heightMult !== undefined ? node.heightMult : 1.0;

  const list: FlatFaceInfo[] = [{ 
    id: node.id, 
    label: node.label, 
    x, 
    y, 
    color: node.color,
    faceType: node.faceType || 'square',
    clipPathType: node.clipPathType || 'none',
    widthMult: wMult,
    heightMult: hMult,
    logicalX: lx,
    logicalY: ly
  }];

  for (const child of node.children) {
    let nextX = x;
    let nextY = y;
    let nextLX = lx;
    let nextLY = ly;
    
    // Shift child coordinates based on parent dimension multiplier
    const childWMult = child.widthMult !== undefined ? child.widthMult : 1.0;
    const childHMult = child.heightMult !== undefined ? child.heightMult : 1.0;

    if (child.dir === 'N') {
      nextY = y - childHMult;
      nextLY = ly - 1;
    } else if (child.dir === 'S') {
      nextY = y + hMult;
      nextLY = ly + 1;
    } else if (child.dir === 'E') {
      nextX = x + wMult;
      nextLX = lx + 1;
    } else if (child.dir === 'W') {
      nextX = x - childWMult;
      nextLX = lx - 1;
    } else {
      // Special diagonal elements or mock connectors
      nextLY = ly - 1;
      nextLX = lx + 1;
    }
    list.push(...getFlatFaces(child, nextX, nextY, nextLX, nextLY));
  }
  return list;
}

export function getNetBounds(node: NetNode) {
  const faces = getFlatFaces(node);
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const f of faces) {
    const fxLeft = f.x;
    const fxRight = f.x + f.widthMult;
    const fyTop = f.y;
    const fyBottom = f.y + f.heightMult;

    if (fxLeft < minX) minX = fxLeft;
    if (fxRight > maxX) maxX = fxRight;
    if (fyTop < minY) minY = fyTop;
    if (fyBottom > maxY) maxY = fyBottom;
  }
  return { minX, maxX, minY, maxY, width: maxX - minX, height: maxY - minY };
}

// Generate an elegant, curated list of Singapore P4 Syllabus Quiz questions
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    solidType: 'cube',
    net: SOLID_NETS.find(n => n.id === 1)!, // Valid Cube cross
    questionText: "Look at the 2D Net in the viewer. Can this net fold to form a complete 3D CUBE?",
    options: ["Yes, it forms a perfect Cube!", "No, some faces will overlap or leave holes!"],
    correctAnswer: "Yes, it forms a perfect Cube!",
    explanation: "Excellent! This is the Latin Cross (T-net). It folds perfectly with no overlapping faces or gaps, forming a valid 3D Cube."
  },
  {
    id: 2,
    solidType: 'cube',
    net: SOLID_NETS.find(n => n.id === 15)!, // Overlap Cube
    questionText: "Can this 2D Net fold to form a complete 3D CUBE?",
    options: ["Yes, it forms a perfect Cube!", "No, some faces will overlap and leave holes!"],
    correctAnswer: "No, some faces will overlap and leave holes!",
    explanation: "Correct! If you hit the 'Fold' button, you will see that the two Lavender Top faces fold into each other and overlap on top, leaving the Front side fully open."
  },
  {
    id: 3,
    solidType: 'cuboid',
    net: SOLID_NETS.find(n => n.id === 201)!, // Valid Cuboid
    questionText: "This net is made of rectangles of three different sizes. Which solid is formed when folded?",
    options: ["A Cube", "A Cuboid", "A Triangular Prism", "None, it is an invalid net!"],
    correctAnswer: "A Cuboid",
    explanation: "Correct! A Cuboid is made of 6 rectangular faces with matching edge lengths. Since opposite faces match, folding this net creates a perfect closed 3D Cuboid."
  },
  {
    id: 4,
    solidType: 'prism',
    net: SOLID_NETS.find(n => n.id === 301)!, // Valid Prism
    questionText: "Look at this net containing 3 squares/rectangles and 2 matching triangles. What solid does it fold into?",
    options: ["A Cube", "A Square Pyramid", "A Triangular Prism", "None, it is invalid!"],
    correctAnswer: "A Triangular Prism",
    explanation: "Superb! A Triangular Prism features 3 rectangular sides that roll together, capped on the ends by 2 triangular bases. It folds into a tent shape."
  },
  {
    id: 5,
    solidType: 'pyramid',
    net: SOLID_NETS.find(n => n.id === 401)!, // Valid Pyramid
    questionText: "Analyse the star net containing 1 central square and 4 triangular flaps. What solid will it form?",
    options: ["A Cube", "A Cuboid", "A Square-Based Pyramid", "A Triangular Prism"],
    correctAnswer: "A Square-Based Pyramid",
    explanation: "Spot on! The four triangles fold up from each edge of the square base to meet at a single point (the apex), forming a Square-Based Pyramid."
  },
  {
    id: 6,
    solidType: 'prism',
    net: SOLID_NETS.find(n => n.id === 303)!, // Invalid Prism
    questionText: "Will this net fold properly to form a closed Triangular Prism?",
    options: ["Yes, it folds into a perfect Triangular Prism!", "No, the triangles fold on the same side and leave one side open!"],
    correctAnswer: "No, the triangles fold on the same side and leave one side open!",
    explanation: "Perfect! By folding, you see both triangular caps are situated on the same right side. They overlap, leaving the left side completely open!"
  },
  {
    id: 7,
    solidType: 'pyramid',
    net: SOLID_NETS.find(n => n.id === 403)!, // Invalid Pyramid
    questionText: "Test-fold this net in the viewer. Can it form a complete, closed Square-Based Pyramid?",
    options: ["Yes!", "No, because the two South triangles overlap!"],
    correctAnswer: "No, because the two South triangles overlap!",
    explanation: "Correct! Two triangular flaps are attached to the exact same edge, causing them to collide and overlap, leaving the opposite North face open."
  }
];
