export const RIG_PARTS = [
  {
    id: 'mast',
    name: 'Hydraulic Mast & Derrick',
    code: 'SYS-01 // MAST',
    color: '#f5b942',
    explodedOffset: [0, 1.35, 0],
    specs: [
      { label: 'Max Mast Height', value: '32 ft (9.75 m)' },
      { label: 'Pullback Capacity', value: '18,500 kgf' },
      { label: 'Feed Stroke', value: '6.4 m' },
    ],
    description:
      'High-tensile lattice steel derrick raised by twin hydraulic cylinders. Guides the rotary head and drill string vertically with zero deflection under deep-rock torque.',
  },
  {
    id: 'rotary',
    name: 'Rotary Drilling Head',
    code: 'SYS-02 // ROTARY',
    color: '#38bdf8',
    explodedOffset: [0, 0.7, 0.95],
    specs: [
      { label: 'Max Torque', value: '6,800 Nm' },
      { label: 'Spindle Speed', value: '0 – 110 RPM' },
      { label: 'Drive Type', value: 'Twin Hydraulic Motor' },
    ],
    description:
      'Heavy-duty planetary gearbox delivering high-torque rotation to the drill string while absorbing axial shock loads during hard-rock DTH percussion.',
  },
  {
    id: 'dth',
    name: 'DTH Hammer & Drill Bit',
    code: 'SYS-03 // DTH-BIT',
    color: '#fb923c',
    explodedOffset: [0, -1.35, 0.5],
    specs: [
      { label: 'Bore Diameter', value: '4.5" / 6.5" / 8"' },
      { label: 'Max Depth', value: '1,500+ ft' },
      { label: 'Bit Type', value: 'Tungsten Carbide Button' },
    ],
    description:
      'Down-The-Hole pneumatic hammer positioned directly behind the tungsten-carbide button bit, fracturing Coimbatore granite and hard-rock aquifers at high speed.',
  },
  {
    id: 'compressor',
    name: 'High-Pressure Air Compressor',
    code: 'SYS-04 // AIR-COMP',
    color: '#22d3ee',
    explodedOffset: [-1.3, 0.45, -0.4],
    specs: [
      { label: 'Air Delivery', value: '1,100 CFM' },
      { label: 'Working Pressure', value: '300 – 350 PSI' },
      { label: 'Cooling', value: 'Heavy-Duty Oil Cooler' },
    ],
    description:
      'Twin-screw high-pressure compressor supplying compressed air down the drill pipe to actuate the DTH hammer and flush rock cuttings to the surface.',
  },
  {
    id: 'pump',
    name: 'Mud & Water Flushing Pump',
    code: 'SYS-05 // MUD-PUMP',
    color: '#60a5fa',
    explodedOffset: [1.3, 0.35, -0.3],
    specs: [
      { label: 'Flow Rate', value: '450 LPM' },
      { label: 'Max Pressure', value: '40 Bar' },
      { label: 'Application', value: 'Overburden & Foam' },
    ],
    description:
      'Triplex reciprocating pump injecting water/foam mixture to stabilize loose topsoil, cool the bit, and clear cuttings from deep formations.',
  },
  {
    id: 'pipes',
    name: 'Drill Pipe & Casing Rack',
    code: 'SYS-06 // CASING',
    color: '#eab308',
    explodedOffset: [1.35, 0.25, 0.75],
    specs: [
      { label: 'Pipe Length', value: '20 ft / Rod' },
      { label: 'Casing', value: 'PVC / MS Heavy Gauge' },
      { label: 'Joint Thread', value: 'API Reg' },
    ],
    description:
      'Seamless alloy-steel drill rods and corrosion-resistant casing pipes that prevent borehole collapse in soft strata and protect groundwater purity.',
  },
  {
    id: 'console',
    name: 'Hydraulic Control Console',
    code: 'SYS-07 // CONSOLE',
    color: '#a78bfa',
    explodedOffset: [-1.25, -0.15, 0.9],
    specs: [
      { label: 'Controls', value: 'Proportional Valves' },
      { label: 'Gauges', value: 'Air, Feed & Torque' },
      { label: 'Safety', value: 'Emergency Shutoff' },
    ],
    description:
      'Operator command station with real-time pressure, RPM, and feed-force gauges for precision control across varying geological layers.',
  },
  {
    id: 'chassis',
    name: 'Heavy-Duty 6x4 Truck Chassis',
    code: 'SYS-08 // CHASSIS',
    color: '#94a3b8',
    explodedOffset: [0, -0.55, -0.5],
    specs: [
      { label: 'Drive', value: '6x4 All-Terrain' },
      { label: 'Stabilizers', value: '4x Hydraulic Jacks' },
      { label: 'Mobility', value: 'Farm & Narrow Sites' },
    ],
    description:
      'Reinforced carrier frame with four hydraulic leveling outriggers, engineered to access agricultural farms, rocky terrain, and tight residential plots.',
  },
];
