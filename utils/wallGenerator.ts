import { Wall } from '../types';

/**
 * Wall thickness in meters (15cm - standard interior wall)
 */
export const WALL_THICKNESS = 0.15;

/**
 * Default room height in meters (2.7m - standard ceiling height)
 */
export const DEFAULT_ROOM_HEIGHT = 2.7;

/**
 * Generate procedural walls from room dimensions
 * 
 * Coordinate system:
 * - Origin (0,0) is at the bottom-left corner of the room
 * - X-axis: width (left to right)
 * - Y-axis: length (bottom to top in 2D, depth in 3D)
 * 
 * @param width Room width in meters
 * @param length Room length in meters
 * @param height Room height in meters
 * @returns Array of 4 wall segments (north, south, east, west)
 */
export function generateWalls(
  width: number,
  length: number,
  height: number
): Wall[] {
  return [
    {
      id: 'wall_north',
      start: { x: 0, y: 0 },
      end: { x: width, y: 0 },
      height,
      thickness: WALL_THICKNESS
    },
    {
      id: 'wall_south',
      start: { x: 0, y: length },
      end: { x: width, y: length },
      height,
      thickness: WALL_THICKNESS
    },
    {
      id: 'wall_west',
      start: { x: 0, y: 0 },
      end: { x: 0, y: length },
      height,
      thickness: WALL_THICKNESS
    },
    {
      id: 'wall_east',
      start: { x: width, y: 0 },
      end: { x: width, y: length },
      height,
      thickness: WALL_THICKNESS
    }
  ];
}

/**
 * Clamp numeric value to fixed precision
 * @param value Number to clamp
 * @param decimals Number of decimal places (default 3)
 */
export function clampPrecision(value: number | undefined, decimals: number = 3): number {
  if (value === undefined || value === null || isNaN(value)) {
    return 0;
  }
  return Number(value.toFixed(decimals));
}
