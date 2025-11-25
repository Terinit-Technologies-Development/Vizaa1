export enum ShapeType {
  TETRAHEDRON = 'Tetrahedron',
  CUBE = 'Cube',
  OCTAHEDRON = 'Octahedron',
  DODECAHEDRON = 'Dodecahedron',
  ICOSAHEDRON = 'Icosahedron',
  MERKABA = 'Merkaba',
  VESICA_PISCIS = 'Vesica Piscis',
  TORUS = 'Torus',
  PI = 'Pi',
  GOLDEN_RATIO = 'Golden Ratio',
  DNA_HELIX = 'DNA Helix',
  FLOWER_OF_LIFE = 'Flower of Life',
  PLATONIC_NEST = 'Platonic Nest'
}

export interface ShapeDefinition {
  id: ShapeType;
  name: string;
  description: string;
  vertices?: number;
  faces?: number;
  element?: string;
}

export interface GeometryConfig {
  showWireframe: boolean;
  autoRotate: boolean;
  color: string;
  glassMaterial: boolean;
}