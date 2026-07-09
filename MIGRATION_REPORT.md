# Migration / Change Report

## Summary

The previous rebuild looked like a generic dark/gold gaming landing page and did not match the supplied BAROBET screenshot. This pass replaces the homepage and application shell with a closer recreation of the original visible runtime layout.

## Major changes

### 1. Shell structure

Replaced the centered top-header layout with the original-style fixed three-zone composition:

- left fixed rail: logo, grouped vertical Korean navigation, Telegram customer panel, small utility text
- centre content: mini-game hero, secondary banner row, match/live area, footer text
- right fixed rail: login/register/language utility row and stacked event banners

### 2. Homepage layout

Rebuilt `HeroSection.vue` to match the screenshot order:

1. large mini-game hero banner
2. sports/casino stadium banner and recommendation/welcome panel
3. upcoming match list, centre match schedule text, live match cards
4. small responsible-gaming style footer text and badge row

### 3. Visual styling

Replaced the former gold-heavy design with the screenshot’s darker blue/black BAROBET look:

- near-black page background
- blue/cyan BAROBET logo styling
- cyan highlights for mini-game text and small headings
- compact sidebar typography
- thin blue-gray borders
- event banner styling in the right rail
- smaller, tighter Korean text layout matching the screenshot scale

### 4. Local placeholder assets

Updated the local BAROBET logo SVG and mark SVG. Original protected or blocked assets were not copied or hotlinked. The large hero graphics are CSS/SVG-like local placeholder shapes: ball, dice, coins, slot machine, silhouettes, flags, shirts, and event tiles.

### 5. Modal behaviour

Retained and restyled frontend-only login/register modals. They open from:

- right rail login/register buttons
- mobile header/drawer buttons
- live match detail buttons
- protected category/game actions

Validation remains frontend-only and no credentials are sent anywhere.

### 6. Routes

Existing Nuxt routes were retained and styled so navigation does not lead to broken/blank pages:

- `/sports/prematch`
- `/sports/live`
- `/casino`
- `/slot`
- `/games`
- `/games/ntry`
- `/games/bet365virtual`
- `/event`
- `/notice`
- `/support`
- `/guide`
- `/mypage`
- fallback dynamic route for unimplemented paths such as `/esports` and `/games/speed`

### 7. Responsive behaviour

Desktop uses the fixed left/right rails to match the screenshot. Tablet/mobile hides both rails and switches to a compact top header plus slide-out drawer.

## Build verification

The following command was run successfully:

```bash
npm run build
```

The Nuxt prerender step also generated static output under `.output/public`.

## Remaining limitations

- The exact original runtime DOM/CSS could not be fully extracted because public access returned only `Loading...` from the live URL.
- Protected/private original images were not copied. CSS/local placeholder graphics are used instead.
- The project contains no real gambling, wallet, deposit, withdrawal, payment, account, session, or betting backend.
- The output can closely match layout, spacing, colours, and hierarchy, but cannot be a literal 1:1 clone of unavailable protected assets.
