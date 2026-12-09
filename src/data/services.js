// Two trades, each with its own colour token (pipe = plumbing, wire = electrical).
export const trades = {
  plumbing: {
    id: 'plumbing',
    name: 'Plumbing',
    colour: 'pipe',
    summary: 'Water in, water out, and everything that stops it going where it should not.',
    jobs: [
      { id: 'leaks', name: 'Leaks and burst pipes', text: 'Finding where the water is coming from, stopping it and repairing the pipe or joint.' },
      { id: 'drains', name: 'Blocked drains and sinks', text: 'Clearing slow or blocked kitchen, bathroom and floor drains.' },
      { id: 'taps', name: 'Taps, mixers and showers', text: 'Repairing dripping taps, or fitting new taps, mixers and shower fittings.' },
      { id: 'toilets', name: 'Toilets and cisterns', text: 'Repairing running or leaking toilets, and replacing cisterns or whole units.' },
      { id: 'heaters', name: 'Water heaters and tanks', text: 'Installing or repairing water heaters, and fixing tank and float-valve problems.' },
      { id: 'fixtures', name: 'New fixtures and pipework', text: 'Fitting basins, sinks and washing machine connections, and extending or replacing pipework.' },
    ],
    signs: ['Water stains on walls or ceilings', 'Low water pressure in one or more taps', 'A tap or toilet that will not stop running', 'Water that drains slowly'],
  },
  electrical: {
    id: 'electrical',
    name: 'Electrical',
    colour: 'wire',
    summary: 'Power, light and the wiring behind the walls that carries them.',
    jobs: [
      { id: 'faults', name: 'Faults and tripping', text: 'Tracing why a circuit trips, a socket is dead or lights flicker, and repairing the cause.' },
      { id: 'sockets', name: 'Sockets and switches', text: 'Replacing damaged sockets and switches, or adding new points where you need them.' },
      { id: 'lighting', name: 'Lighting', text: 'Installing indoor and outdoor lights, and rewiring fittings that no longer work.' },
      { id: 'fans', name: 'Fans and appliances', text: 'Fitting ceiling fans, extractor fans and fixed appliance connections.' },
      { id: 'boards', name: 'Fuse boards and breakers', text: 'Replacing breakers and fuses, and upgrading or tidying a distribution board.' },
      { id: 'wiring', name: 'New wiring and rewiring', text: 'Running new circuits for an extension or renovation, and replacing old or damaged wiring.' },
    ],
    signs: ['Burning smell near a socket or switch', 'Breakers that trip repeatedly', 'Warm or discoloured faceplates', 'Lights that dim when an appliance starts'],
  },
};

export const tradeList = Object.values(trades);

// The rooms shown in the cutaway house on the home page.
export const rooms = [
  {
    id: 'bathroom',
    name: 'Bathroom',
    jobs: [
      { trade: 'plumbing', job: 'taps', label: 'Dripping tap or shower' },
      { trade: 'plumbing', job: 'toilets', label: 'Running or leaking toilet' },
      { trade: 'electrical', job: 'fans', label: 'Extractor fan not working' },
    ],
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    jobs: [
      { trade: 'electrical', job: 'sockets', label: 'Dead or damaged socket' },
      { trade: 'electrical', job: 'fans', label: 'Ceiling fan fitting' },
      { trade: 'electrical', job: 'lighting', label: 'Flickering light' },
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    jobs: [
      { trade: 'plumbing', job: 'drains', label: 'Blocked or slow sink' },
      { trade: 'plumbing', job: 'leaks', label: 'Leak under the sink' },
      { trade: 'electrical', job: 'sockets', label: 'Extra socket for appliances' },
    ],
  },
  {
    id: 'utility',
    name: 'Utility',
    jobs: [
      { trade: 'plumbing', job: 'heaters', label: 'Water heater or tank' },
      { trade: 'electrical', job: 'boards', label: 'Breaker keeps tripping' },
      { trade: 'electrical', job: 'faults', label: 'Power fault on one circuit' },
    ],
  },
];

export const jobOptions = [
  ...trades.plumbing.jobs.map((j) => ({ value: `plumbing:${j.id}`, label: `Plumbing: ${j.name}` })),
  ...trades.electrical.jobs.map((j) => ({ value: `electrical:${j.id}`, label: `Electrical: ${j.name}` })),
  { value: 'other', label: 'Something else or not sure' },
];
