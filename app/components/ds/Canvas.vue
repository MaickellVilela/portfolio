<script setup lang="ts">
// One data source drawn twice: as the existing editor showed it ("before")
// and as the redesigned canvas shows it ("after"). Both are drawings made for
// this page from how each canvas behaves, with invented sample tables.
const props = withDefaults(defineProps<{
  kind: 'before' | 'after'
  /** Numbered markers, in viewBox units. */
  marks?: { n: number; x: number; y: number }[]
  label: string
  animate?: boolean
}>(), { marks: () => [], animate: false })

const VIEW = { w: 1200, h: 440 }

/* ── After: cards with fields, joins on the card, curves by side ── */
const W = 232
const HEAD = 36
const ROW = 22

interface Field { name: string; type: string; key?: boolean }
const tables: { id: string; name: string; x: number; y: number; fields: Field[] }[] = [
  { id: 'orders', name: 'Orders', x: 40, y: 30, fields: [
    { name: 'order_id', type: 'INT' },
    { name: 'customer_id', type: 'INT', key: true },
    { name: 'product_id', type: 'INT', key: true },
    { name: 'ordered_at', type: 'DATE' },
    { name: 'amount', type: 'DECIMAL' },
  ] },
  { id: 'customers', name: 'Customers', x: 40, y: 232, fields: [
    { name: 'customer_id', type: 'INT', key: true },
    { name: 'name', type: 'TEXT' },
    { name: 'region', type: 'TEXT' },
    { name: 'segment', type: 'TEXT' },
  ] },
  { id: 'products', name: 'Products', x: 340, y: 262, fields: [
    { name: 'product_id', type: 'INT', key: true },
    { name: 'name', type: 'TEXT' },
    { name: 'category', type: 'TEXT' },
    { name: 'unit_price', type: 'DECIMAL' },
  ] },
]
const tableHeight = (fields: Field[]) => HEAD + fields.length * ROW + 10

const joins = [
  { id: 'j1', name: 'Orders + Customers', type: 'Left', x: 340, y: 72, left: 'Orders', right: 'Customers', on: 'customer_id' },
  { id: 'j2', name: 'With products', type: 'Inner', x: 640, y: 112, left: 'Orders + Customers', right: 'Products', on: 'product_id' },
]
const JOIN_H = 142
const output = { x: 940, y: 112, h: 84 }

// A curve with horizontal tangents: the handle is half the horizontal
// distance, and never shorter than 48.
function curve(fx: number, fy: number, tx: number, ty: number) {
  const c = Math.max(48, Math.abs(tx - fx) * 0.5)
  return `M${fx} ${fy}C${fx + c} ${fy} ${tx - c} ${ty} ${tx} ${ty}`
}
const out = (x: number, y: number) => [x + W, y + 18] as const
const table = (id: string) => tables.find((t) => t.id === id)!
const LEFT = '#3B6BB5'
const RIGHT = '#8B5CF6'
const INK = '#25262E'
const wires = [
  { d: curve(...out(table('orders').x, table('orders').y), joins[0]!.x, joins[0]!.y + 46), colour: LEFT },
  { d: curve(...out(table('customers').x, table('customers').y), joins[0]!.x, joins[0]!.y + 74), colour: RIGHT },
  { d: curve(...out(joins[0]!.x, joins[0]!.y), joins[1]!.x, joins[1]!.y + 46), colour: LEFT },
  { d: curve(...out(table('products').x, table('products').y), joins[1]!.x, joins[1]!.y + 74), colour: RIGHT },
  { d: curve(...out(joins[1]!.x, joins[1]!.y), output.x, output.y + 18), colour: INK },
]
const ports = [
  ...tables.map((t) => ({ x: t.x + W, y: t.y + 18, colour: '#6B6B6B' })),
  ...joins.flatMap((j) => [
    { x: j.x + W, y: j.y + 18, colour: '#6B6B6B' },
    { x: j.x, y: j.y + 46, colour: LEFT },
    { x: j.x, y: j.y + 74, colour: RIGHT },
  ]),
  { x: output.x, y: output.y + 18, colour: INK },
]

/* ── Before: a pill with a name, right-angled lines into one point ── */
const PILL = { w: 168, h: 38 }
const pills = [
  { id: 'orders', name: 'Orders', x: 60, y: 120, join: false },
  { id: 'customers', name: 'Customers', x: 60, y: 200, join: false },
  { id: 'products', name: 'Products', x: 60, y: 280, join: false },
  { id: 'j1', name: 'Join', x: 516, y: 110, join: true },
  { id: 'j2', name: 'Join', x: 516, y: 230, join: true },
  { id: 'out', name: 'Output', x: 950, y: 201, join: false },
]
const pill = (id: string) => pills.find((p) => p.id === id)!
// A right-angled line with rounded corners, from the right of one pill to the
// left of another.
function elbow(from: string, to: string) {
  const a = pill(from)
  const b = pill(to)
  const sx = a.x + PILL.w
  const sy = a.y + PILL.h / 2
  const tx = b.x - 7
  const ty = b.y + PILL.h / 2
  const mx = (sx + tx) / 2
  if (Math.abs(ty - sy) < 1) return `M${sx} ${sy}H${tx}`
  const r = 5
  const s = ty > sy ? 1 : -1
  return `M${sx} ${sy}H${mx - r}Q${mx} ${sy} ${mx} ${sy + s * r}V${ty - s * r}Q${mx} ${ty} ${mx + r} ${ty}H${tx}`
}
const elbows = [
  elbow('orders', 'j1'), elbow('customers', 'j1'),
  elbow('orders', 'j2'), elbow('products', 'j2'),
  elbow('j1', 'out'), elbow('j2', 'out'),
]
const uid = useId()
</script>

<template>
  <div class="overflow-x-auto rounded-xl" tabindex="0" role="group" :aria-label="label">
    <svg
      class="block w-full min-w-176"
      :viewBox="`0 0 ${VIEW.w} ${VIEW.h}`"
      role="img"
      :aria-label="label"
      font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    >
      <defs>
        <pattern :id="`${uid}-dots`" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#D8D8D8" />
        </pattern>
        <marker :id="`${uid}-arrow`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#999" />
        </marker>
        <filter :id="`${uid}-shadow`" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#000" flood-opacity="0.1" />
        </filter>
      </defs>

      <!-- After -->
      <template v-if="props.kind === 'after'">
        <rect :width="VIEW.w" :height="VIEW.h" fill="#FAFAFA" />
        <rect :width="VIEW.w" :height="VIEW.h" :fill="`url(#${uid}-dots)`" />

        <g fill="none" stroke-width="2" stroke-linecap="round">
          <path
            v-for="(wire, i) in wires"
            :key="i"
            :d="wire.d"
            :stroke="wire.colour"
            pathLength="1"
            :class="props.animate && 'ds-draw'"
            :style="props.animate ? `animation-delay:${0.25 + i * 0.18}s` : undefined"
          />
        </g>

        <g v-for="t in tables" :key="t.id" :filter="`url(#${uid}-shadow)`">
          <rect :x="t.x" :y="t.y" :width="W" :height="tableHeight(t.fields)" rx="8" fill="#fff" stroke="#D8D8D8" />
          <path :d="`M${t.x} ${t.y + HEAD}V${t.y + 8}a8 8 0 0 1 8-8H${t.x + W - 8}a8 8 0 0 1 8 8V${t.y + HEAD}z`" fill="#F7F9FC" />
          <path :d="`M${t.x} ${t.y + HEAD}H${t.x + W}`" stroke="#E2E2E2" />
          <g :transform="`translate(${t.x + 14} ${t.y + 11})`" fill="none" stroke="#6B6B6B" stroke-width="1.3">
            <rect width="14" height="14" rx="2" /><path d="M0 5h14M5 5v9" />
          </g>
          <text :x="t.x + 37" :y="t.y + 23" font-size="13" font-weight="600" fill="#25262E">{{ t.name }}</text>
          <text :x="t.x + W - 14" :y="t.y + 23" font-size="11" fill="#6B6B6B" text-anchor="end">{{ t.fields.length }} fields</text>
          <g v-for="(f, i) in t.fields" :key="f.name">
            <rect v-if="f.key" :x="t.x + 6" :y="t.y + HEAD + 5 + i * ROW" :width="W - 12" :height="ROW - 2" rx="4" fill="#F1ECFA" />
            <circle :cx="t.x + 18" :cy="t.y + HEAD + 15 + i * ROW" r="2.5" :fill="f.key ? '#3B1770' : '#9A9A9A'" />
            <text :x="t.x + 28" :y="t.y + HEAD + 19 + i * ROW" font-size="12" :font-weight="f.key ? 600 : 400" :fill="f.key ? '#3B1770' : '#25262E'">{{ f.name }}</text>
            <text :x="t.x + W - 14" :y="t.y + HEAD + 19 + i * ROW" font-size="10.5" :fill="f.key ? '#6F42A5' : '#6B6B6B'" text-anchor="end">{{ f.type }}</text>
          </g>
        </g>

        <g v-for="j in joins" :key="j.id" :filter="`url(#${uid}-shadow)`">
          <rect :x="j.x" :y="j.y" :width="W" :height="JOIN_H" rx="8" fill="#fff" stroke="#C9B8EC" />
          <path :d="`M${j.x} ${j.y + HEAD}V${j.y + 8}a8 8 0 0 1 8-8H${j.x + W - 8}a8 8 0 0 1 8 8V${j.y + HEAD}z`" fill="#F5F1FC" />
          <text :x="j.x + 14" :y="j.y + 23" font-size="13" font-weight="600" fill="#25262E">{{ j.name }}</text>
          <!-- Join type, as overlapping circles -->
          <g :transform="`translate(${j.x + W - 44} ${j.y + 18})`">
            <circle cx="0" cy="0" r="8" :fill="j.type === 'Left' ? '#3B1770' : '#fff'" stroke="#3B1770" stroke-width="1.3" />
            <circle cx="10" cy="0" r="8" fill="none" stroke="#3B1770" stroke-width="1.3" />
            <path d="M5 -6.2a8 8 0 0 1 0 12.4a8 8 0 0 1 0 -12.4z" fill="#3B1770" />
          </g>
          <text :x="j.x + 14" :y="j.y + 50" font-size="10.5" fill="#6B6B6B">Left</text>
          <text :x="j.x + 50" :y="j.y + 50" font-size="12" fill="#25262E">{{ j.left }}</text>
          <text :x="j.x + 14" :y="j.y + 78" font-size="10.5" fill="#6B6B6B">Right</text>
          <text :x="j.x + 50" :y="j.y + 78" font-size="12" fill="#25262E">{{ j.right }}</text>
          <path :d="`M${j.x + 12} ${j.y + 92}H${j.x + W - 12}`" stroke="#E2E2E2" />
          <text :x="j.x + 14" :y="j.y + 109" font-size="10.5" fill="#6B6B6B">{{ j.type }} join · match on</text>
          <rect :x="j.x + 12" :y="j.y + 116" :width="W - 24" height="20" rx="4" fill="#F8F6FC" stroke="#E2E2E2" />
          <text :x="j.x + W / 2" :y="j.y + 130" font-size="11" fill="#3B1770" text-anchor="middle" font-weight="600">{{ j.on }} = {{ j.on }}</text>
        </g>

        <g :filter="`url(#${uid}-shadow)`">
          <rect :x="output.x" :y="output.y" :width="W" :height="output.h" rx="8" fill="#fff" stroke="#25262E" />
          <path :d="`M${output.x} ${output.y + HEAD}V${output.y + 8}a8 8 0 0 1 8-8H${output.x + W - 8}a8 8 0 0 1 8 8V${output.y + HEAD}z`" fill="#25262E" />
          <text :x="output.x + 14" :y="output.y + 23" font-size="13" font-weight="600" fill="#fff">Output</text>
          <text :x="output.x + 14" :y="output.y + 60" font-size="12" fill="#25262E">Final dataset</text>
          <text :x="output.x + W - 14" :y="output.y + 60" font-size="11" fill="#6B6B6B" text-anchor="end">13 columns</text>
        </g>

        <circle v-for="(p, i) in ports" :key="i" :cx="p.x" :cy="p.y" r="5" :fill="p.colour" stroke="#fff" stroke-width="2" />
      </template>

      <!-- Before -->
      <template v-else>
        <rect :width="VIEW.w" :height="VIEW.h" fill="#fff" />
        <rect x="12" y="12" :width="VIEW.w - 24" :height="VIEW.h - 24" rx="8" fill="none" stroke="#67788E" stroke-width="2" stroke-dasharray="7 6" />
        <rect x="32" y="32" width="86" height="30" rx="3" fill="#fff" stroke="#B8C5D5" />
        <text x="75" y="52" font-size="12" fill="#001737" text-anchor="middle">Add Join</text>

        <g fill="none" stroke="#999" stroke-width="1">
          <path v-for="(d, i) in elbows" :key="i" :d="d" :marker-end="`url(#${uid}-arrow)`" />
        </g>

        <g v-for="p in pills" :key="p.id" :filter="`url(#${uid}-shadow)`">
          <rect :x="p.x" :y="p.y" :width="PILL.w" :height="PILL.h" rx="4" :fill="p.join ? '#FAFAFA' : '#E8F4FC'" stroke="#B8C5D5" />
          <rect :x="p.x + 12" :y="p.y + 11" width="16" height="16" rx="3" fill="none" stroke="#546176" stroke-width="1.2" />
          <text :x="p.x + 38" :y="p.y + 23.5" font-size="12" fill="#001737">{{ p.name }}</text>
          <path v-if="p.id !== 'out'" :d="`M${p.x + PILL.w - 22} ${p.y + 19}h9`" stroke="#546176" stroke-width="1.3" />
          <circle :cx="p.x" :cy="p.y + 19" r="3" fill="#999" />
          <circle v-if="p.id !== 'out'" :cx="p.x + PILL.w" :cy="p.y + 19" r="3" fill="#999" />
        </g>
      </template>

      <g v-for="m in props.marks" :key="m.n">
        <circle :cx="m.x" :cy="m.y" r="15" fill="#C5267E" stroke="#fff" stroke-width="2.5" />
        <text :x="m.x" :y="m.y + 5" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">{{ m.n }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.ds-draw {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: ds-draw 0.9s cubic-bezier(0.3, 0, 0.2, 1) forwards;
}
@keyframes ds-draw {
  to { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ds-draw { animation: none; stroke-dashoffset: 0; }
}
</style>
