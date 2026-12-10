import { BuildingState, ProjectData } from '../../types/game';
import { detectRoomsFromWalls } from '../rooms/roomDetector';

/**
 * Cozy isometric showcase room inspired by warm Scandinavian / stylized diorama interiors.
 * Used both for the live Main Menu background and as an optional starter template.
 */
export function createShowcaseBuilding(): BuildingState {
  const walls = [
    // Back-left wall with door and fireplace zone
    {
      id: 'w_back_left',
      floorIndex: 0,
      start: [-4, -3] as [number, number],
      end: [4, -3] as [number, number],
      height: 2.8,
      thickness: 0.22,
      interiorMaterialId: 'wall_sage_scallop',
      interiorColor: '#5F8C71',
      exteriorMaterialId: 'wall_warm_plaster',
      exteriorColor: '#EFE7DC',
      openings: [
        {
          id: 'op_win_1',
          type: 'window' as const,
          offset: 0.24,
          width: 1.35,
          height: 1.45,
          sillHeight: 0.78,
          frameColor: '#F3ECE2',
          style: 'curtain' as const,
          price: 220,
        },
        {
          id: 'op_win_2',
          type: 'window' as const,
          offset: 0.76,
          width: 1.35,
          height: 1.45,
          sillHeight: 0.78,
          frameColor: '#F3ECE2',
          style: 'curtain' as const,
          price: 220,
        },
      ],
    },
    // Back-right wall with large window
    {
      id: 'w_back_right',
      floorIndex: 0,
      start: [4, -3] as [number, number],
      end: [4, 3.5] as [number, number],
      height: 2.8,
      thickness: 0.22,
      interiorMaterialId: 'wall_sage_scallop',
      interiorColor: '#5F8C71',
      exteriorMaterialId: 'wall_warm_plaster',
      exteriorColor: '#EFE7DC',
      openings: [
        {
          id: 'op_win_3',
          type: 'window' as const,
          offset: 0.68,
          width: 1.85,
          height: 1.45,
          sillHeight: 0.78,
          frameColor: '#F3ECE2',
          style: 'curtain' as const,
          price: 240,
        },
      ],
    },
    // Front-right wall
    {
      id: 'w_front_right',
      floorIndex: 0,
      start: [4, 3.5] as [number, number],
      end: [-4, 3.5] as [number, number],
      height: 2.8,
      thickness: 0.22,
      interiorMaterialId: 'wall_warm_plaster',
      interiorColor: '#EFE7DC',
      exteriorMaterialId: 'wall_warm_plaster',
      exteriorColor: '#EFE7DC',
      openings: [],
    },
    // Left wall with cozy blue entrance door
    {
      id: 'w_left',
      floorIndex: 0,
      start: [-4, 3.5] as [number, number],
      end: [-4, -3] as [number, number],
      height: 2.8,
      thickness: 0.22,
      interiorMaterialId: 'wall_sage_scallop',
      interiorColor: '#5F8C71',
      exteriorMaterialId: 'wall_warm_plaster',
      exteriorColor: '#EFE7DC',
      openings: [
        {
          id: 'op_door_1',
          type: 'door' as const,
          offset: 0.45,
          width: 1.1,
          height: 2.2,
          sillHeight: 0,
          frameColor: '#6E88A1',
          style: 'classic' as const,
          price: 260,
        },
      ],
    },
  ];

  const rooms = detectRoomsFromWalls(walls, [], 0);
  if (rooms[0]) {
    rooms[0].name = 'Cozy Living Room';
    rooms[0].floorMaterialId = 'floor_herringbone_honey';
    rooms[0].floorColor = '#C78A5B';
  }

  return {
    walls,
    rooms,
    furniture: [
      {
        id: 'f_fireplace',
        catalogId: 'fireplace_hearth',
        floorIndex: 0,
        position: [0, 0, -2.62],
        rotationY: 0,
        scale: 1,
        color: '#F2ECE3',
        accentColor: '#E5B299',
        materialId: 'furn_painted_matte',
        lightOn: true,
      },
      {
        id: 'f_rug_main',
        catalogId: 'rug_cozy',
        floorIndex: 0,
        position: [0.1, 0, -0.3],
        rotationY: 0,
        scale: 1.15,
        color: '#EDE4D7',
        accentColor: '#8E8B9E',
        materialId: 'furn_soft_fabric',
      },
      {
        id: 'f_sofa',
        catalogId: 'sofa_cozy',
        floorIndex: 0,
        position: [0.15, 0, 0.85],
        rotationY: Math.PI,
        scale: 1,
        color: '#D9865B',
        accentColor: '#E8B84B',
        materialId: 'furn_soft_fabric',
      },
      {
        id: 'f_armchair_1',
        catalogId: 'armchair_cozy',
        floorIndex: 0,
        position: [-1.55, 0, -0.25],
        rotationY: Math.PI / 2.2,
        scale: 1,
        color: '#D9865B',
        accentColor: '#F5EFE6',
        materialId: 'furn_soft_fabric',
      },
      {
        id: 'f_coffee',
        catalogId: 'coffee_table_oval',
        floorIndex: 0,
        position: [0.1, 0, -0.3],
        rotationY: 0,
        scale: 1,
        color: '#D8A373',
        accentColor: '#E8B84B',
        materialId: 'furn_matte_wood',
      },
      {
        id: 'f_media',
        catalogId: 'tv_media_wall',
        floorIndex: 0,
        position: [3.62, 0, -1.2],
        rotationY: -Math.PI / 2,
        scale: 0.95,
        color: '#C89262',
        accentColor: '#4A4B56',
        materialId: 'furn_matte_wood',
      },
      {
        id: 'f_floor_lamp',
        catalogId: 'floor_lamp',
        floorIndex: 0,
        position: [2.8, 0, -2.35],
        rotationY: 0,
        scale: 1,
        color: '#C89262',
        accentColor: '#F8E6C1',
        materialId: 'furn_matte_wood',
        lightOn: true,
      },
      {
        id: 'f_side_table',
        catalogId: 'side_table_sq',
        floorIndex: 0,
        position: [-1.25, 0, 0.85],
        rotationY: 0,
        scale: 1,
        color: '#D19968',
        accentColor: '#F5EFE6',
        materialId: 'furn_matte_wood',
      },
      {
        id: 'f_table_lamp',
        catalogId: 'table_lamp',
        floorIndex: 0,
        position: [-1.25, 0.54, 0.85],
        rotationY: 0,
        scale: 1,
        color: '#E5B299',
        accentColor: '#FAE8C3',
        materialId: 'furn_painted_matte',
        lightOn: true,
      },
      {
        id: 'f_dining',
        catalogId: 'dining_set',
        floorIndex: 0,
        position: [2.5, 0, 1.55],
        rotationY: 0,
        scale: 0.95,
        color: '#C78E60',
        accentColor: '#EFE7DC',
        materialId: 'furn_matte_wood',
      },
      {
        id: 'f_desk',
        catalogId: 'study_desk',
        floorIndex: 0,
        position: [-2.4, 0, 2.3],
        rotationY: Math.PI / 4,
        scale: 0.95,
        color: '#C48A5E',
        accentColor: '#F2ECE3',
        materialId: 'furn_matte_wood',
      },
      {
        id: 'f_plant_1',
        catalogId: 'plant_monstera',
        floorIndex: 0,
        position: [-3.35, 0, -2.35],
        rotationY: 0.5,
        scale: 1,
        color: '#6B9966',
        accentColor: '#EFE7DC',
        materialId: 'furn_painted_matte',
      },
      {
        id: 'f_cactus',
        catalogId: 'plant_cactus',
        floorIndex: 0,
        position: [3.35, 0, 2.75],
        rotationY: 0,
        scale: 1,
        color: '#78A367',
        accentColor: '#EFE7DC',
        materialId: 'furn_painted_matte',
      },
    ],
    exterior: {
      roofVisible: false,
      roofStyle: 'gabled',
      roofColor: '#B86F52',
      foundationColor: '#7E7A72',
      backdropColor: '#8FB2A7',
    },
  };
}

export function createEmptyProject(params: {
  name: string;
  sizeKey: 'cozy' | 'standard' | 'estate';
  plotType: 'meadow' | 'desert' | 'coastal' | 'forest';
  environment: 'day' | 'sunset' | 'night';
  budget: number;
  challengeId?: string | null;
  withStarterRoom?: boolean;
}): ProjectData {
  const sizeMap = {
    cozy: { width: 12, depth: 12 },
    standard: { width: 18, depth: 16 },
    estate: { width: 24, depth: 22 },
  };
  const backdropMap = {
    meadow: '#8FB2A7',
    desert: '#C9A886',
    coastal: '#9EBEC7',
    forest: '#7D9E8B',
  };
  const dims = sizeMap[params.sizeKey];
  const now = new Date().toISOString();

  const building: BuildingState = params.withStarterRoom
    ? {
        ...createShowcaseBuilding(),
        exterior: {
          roofVisible: false,
          roofStyle: 'gabled',
          roofColor: '#B86F52',
          foundationColor: '#7E7A72',
          backdropColor: backdropMap[params.plotType],
        },
      }
    : {
        walls: [],
        rooms: [],
        furniture: [],
        exterior: {
          roofVisible: false,
          roofStyle: 'gabled',
          roofColor: '#B86F52',
          foundationColor: '#7E7A72',
          backdropColor: backdropMap[params.plotType],
        },
      };

  return {
    version: 1,
    id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: params.name.trim() || 'Untitled Dream House',
    createdAt: now,
    updatedAt: now,
    plot: {
      sizeKey: params.sizeKey,
      width: dims.width,
      depth: dims.depth,
      type: params.plotType,
      environment: params.environment,
    },
    budget: params.budget,
    spent: 0,
    challengeId: params.challengeId ?? null,
    building,
  };
}
