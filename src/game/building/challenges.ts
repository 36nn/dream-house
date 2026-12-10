import {
  ChallengeEvaluation,
  DesignChallenge,
  ProjectData,
} from '../../types/game';
import { getCatalogItem } from '../assets/catalog';

export const DESIGN_CHALLENGES: DesignChallenge[] = [
  {
    id: 'cozy_scandi_living',
    title: 'Cozy Scandinavian Living Room',
    subtitle: 'Warm timber, soft light, and inviting seating',
    description:
      'Construct an enclosed living space with natural daylight, warm lighting, and comfortable seating while staying within budget.',
    difficulty: 'Easy',
    budget: 5500,
    reward: 1200,
    plotSize: 'cozy',
    plotType: 'meadow',
    lighting: 'sunset',
    requirements: [
      { id: 'r1', label: 'Create at least 1 enclosed room', type: 'min_rooms', targetValue: 1 },
      { id: 'r2', label: 'Room area at least 16 m²', type: 'min_area', targetValue: 16 },
      { id: 'r3', label: 'Place at least 1 window & 1 door', type: 'min_windows', targetValue: 1 },
      { id: 'r4', label: 'Place at least 2 Living Room pieces', type: 'category_count', category: 'living', targetValue: 2 },
      { id: 'r5', label: 'Add at least 1 warm light source', type: 'min_lights', targetValue: 1 },
      { id: 'r6', label: 'Stay within $5,500 budget', type: 'max_budget', targetValue: 5500 },
    ],
  },
  {
    id: 'studio_apartment',
    title: 'Compact Studio Apartment',
    subtitle: 'Smart layout for living, sleeping, and cooking',
    description:
      'Design a compact urban studio featuring a cozy bed, kitchen counter, seating, and plants without exceeding a tight budget.',
    difficulty: 'Medium',
    budget: 7200,
    reward: 1800,
    plotSize: 'cozy',
    plotType: 'coastal',
    lighting: 'day',
    requirements: [
      { id: 'r1', label: 'Create at least 1 enclosed room', type: 'min_rooms', targetValue: 1 },
      { id: 'r2', label: 'Total area at least 24 m²', type: 'min_area', targetValue: 24 },
      { id: 'r3', label: 'Add at least 1 entrance door', type: 'min_doors', targetValue: 1 },
      { id: 'r4', label: 'Include Bedroom furniture (1+)', type: 'category_count', category: 'bedroom', targetValue: 1 },
      { id: 'r5', label: 'Include Kitchen furniture (1+)', type: 'category_count', category: 'kitchen', targetValue: 1 },
      { id: 'r6', label: 'Add greenery or decor (2+)', type: 'category_count', category: 'decoration', targetValue: 2 },
    ],
  },
  {
    id: 'dream_family_home',
    title: 'Warm Family Sanctuary',
    subtitle: 'Multi-room retreat with dining, living, and bedroom',
    description:
      'Build a multi-room home with distinct zones: a welcoming living room, a restful bedroom, a dining space, and natural windows.',
    difficulty: 'Hard',
    budget: 14000,
    reward: 3200,
    plotSize: 'standard',
    plotType: 'forest',
    lighting: 'sunset',
    requirements: [
      { id: 'r1', label: 'Create at least 2 enclosed rooms', type: 'min_rooms', targetValue: 2 },
      { id: 'r2', label: 'Total floor area at least 36 m²', type: 'min_area', targetValue: 36 },
      { id: 'r3', label: 'Place at least 2 windows', type: 'min_windows', targetValue: 2 },
      { id: 'r4', label: 'Living Room items (2+)', type: 'category_count', category: 'living', targetValue: 2 },
      { id: 'r5', label: 'Bedroom items (2+)', type: 'category_count', category: 'bedroom', targetValue: 2 },
      { id: 'r6', label: 'Dining items (1+)', type: 'category_count', category: 'dining', targetValue: 1 },
    ],
  },
];

export function evaluateChallenge(
  project: ProjectData,
  challenge: DesignChallenge
): ChallengeEvaluation {
  const { walls, rooms, furniture } = project.building;
  const totalArea = rooms.reduce((sum, r) => sum + r.area, 0);
  const totalWindows = walls.reduce(
    (sum, w) => sum + w.openings.filter((o) => o.type === 'window').length,
    0
  );
  const totalDoors = walls.reduce(
    (sum, w) => sum + w.openings.filter((o) => o.type === 'door').length,
    0
  );
  const lightCount = furniture.filter((f) => getCatalogItem(f.catalogId)?.isLightSource).length;

  const breakdown: ChallengeEvaluation['breakdown'] = [];
  const reqWeight = Math.floor(75 / Math.max(1, challenge.requirements.length));

  let allReqsPassed = true;

  for (const req of challenge.requirements) {
    let actual = 0;
    let passed = false;
    let reason = '';

    switch (req.type) {
      case 'min_rooms':
        actual = rooms.length;
        passed = actual >= req.targetValue;
        reason = `${actual} / ${req.targetValue} enclosed room(s) detected`;
        break;
      case 'min_area':
        actual = Math.round(totalArea);
        passed = totalArea >= req.targetValue;
        reason = `${actual} m² / ${req.targetValue} m² floor space`;
        break;
      case 'min_windows':
        actual = totalWindows;
        passed = actual >= req.targetValue;
        reason = `${actual} / ${req.targetValue} window(s) installed`;
        break;
      case 'min_doors':
        actual = totalDoors;
        passed = actual >= req.targetValue;
        reason = `${actual} / ${req.targetValue} door(s) installed`;
        break;
      case 'min_lights':
        actual = lightCount;
        passed = actual >= req.targetValue;
        reason = `${actual} / ${req.targetValue} light source(s) placed`;
        break;
      case 'max_budget':
        actual = project.spent;
        passed = project.spent <= req.targetValue;
        reason = `$${project.spent.toLocaleString()} spent of $${req.targetValue.toLocaleString()} max`;
        break;
      case 'category_count':
        actual = furniture.filter(
          (f) => getCatalogItem(f.catalogId)?.category === req.category
        ).length;
        passed = actual >= req.targetValue;
        reason = `${actual} / ${req.targetValue} item(s) in ${req.category}`;
        break;
    }

    if (!passed) allReqsPassed = false;
    breakdown.push({
      label: req.label,
      score: passed ? reqWeight : Math.round(reqWeight * Math.min(0.6, actual / Math.max(1, req.targetValue))),
      maxScore: reqWeight,
      passed,
      reason,
    });
  }

  // Color harmony & atmosphere bonus (up to 15 pts)
  const uniqueColors = new Set(furniture.map((f) => f.color.toLowerCase()));
  const harmonyPassed = furniture.length >= 3 && uniqueColors.size <= 6;
  breakdown.push({
    label: 'Color Harmony & Cohesion',
    score: harmonyPassed ? 15 : furniture.length >= 2 ? 9 : 4,
    maxScore: 15,
    passed: harmonyPassed,
    reason: harmonyPassed
      ? `Cohesive palette (${uniqueColors.size} coordinated tones)`
      : 'Add at least 3 pieces with a coordinated palette (<= 6 colors)',
  });

  // Space & livability bonus (up to 10 pts)
  const hasDecor = furniture.some(
    (f) => getCatalogItem(f.catalogId)?.category === 'decoration'
  );
  breakdown.push({
    label: 'Atmosphere & Finishing Touches',
    score: hasDecor && lightCount > 0 ? 10 : hasDecor || lightCount > 0 ? 6 : 2,
    maxScore: 10,
    passed: hasDecor && lightCount > 0,
    reason:
      hasDecor && lightCount > 0
        ? 'Warm lighting and cozy decor bring the room to life'
        : 'Combine plants/rugs with warm lamps for maximum coziness',
  });

  const totalScore = Math.min(
    100,
    breakdown.reduce((acc, item) => acc + item.score, 0)
  );

  return {
    totalScore,
    passed: allReqsPassed && totalScore >= 70,
    breakdown,
  };
}
