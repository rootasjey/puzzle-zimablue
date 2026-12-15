# Changelog

Notable changes to Puzzle Zimablue are recorded here. Releases follow [Semantic Versioning](https://semver.org/).

## [0.11.16] - 2026-12-14

### Fixed

- Keep verification and password-reset links on their isolated Workers Preview host.

## [0.11.15] - 2026-12-14

### Fixed

- Keep the active gameplay-menu link on its yellow menu surface instead of applying the mobile bottom-bar tile style.

## [0.11.14] - 2026-12-14

### Fixed

- Allow guests to replay a restored completed puzzle and resume the new board after refresh.

### Improved

- Use a high-contrast blue active navigation tile in both themes, with yellow kept to a small shadow accent.

## [0.11.13] - 2026-12-13

### Fixed

- Keep a completed result pending until it is attached, and preserve concurrent session updates during replay.

### Improved

- Make the selected mobile navigation item distinct in both themes with a high-contrast surface and theme-aware text.

## [0.11.12] - 2026-12-13

### Fixed

- Clear the completed return state before replay and synchronize against the current account session revision.

### Improved

- Use the bright yellow as an accent on selected mobile navigation items and the Master empty state, keeping their text on theme surfaces for better contrast.

## [0.11.11] - 2026-12-13

### Fixed

- Restore the completed guest attempt after login without replacing an existing account session.

- Keep keyboard focus visible on the active mobile navigation item in gameplay menus and forced-colors mode.

## [0.11.10] - 2026-12-13

### Fixed

- Return to the completed puzzle after login and keep its result available if progress saving fails.

- Keep the selected mobile navigation item legible in dark mode and give keyboard focus a distinct high-contrast ring.

## [0.11.9] - 2026-10-27

### Improved

- Add a compact checkmark to correctly placed pieces in daily puzzles.

## [0.11.8] - 2026-10-23

### Fixed

- Render each source-image fragment in its correct position on the completion screen.

## [0.11.7] - 2026-10-23

### Improved

- Make the selected piece's floating shadow deeper and more visible.

## [0.11.6] - 2026-10-23

### Improved

- Refine the selected puzzle-piece float with a slower, smaller lift and no scaling.

## [0.11.5] - 2026-10-23

### Improved

- Apply the Master floating selection and placed-group borders to daily puzzles.

## [0.11.4] - 2026-10-22

### Fixed

- Preserve the correct image crop while dragging puzzle pieces.

## [0.11.3] - 2026-10-22

### Improved

- Lift the selected Master tile above its stationary slot marker, with a soft shadow and reduced-motion support.

## [0.11.2] - 2026-10-22

### Improved

- Give the selected Master tile a gentle floating frame and make correctly placed groups easier to distinguish.

## [0.11.1] - 2026-10-22

### Improved

- Restore the penultimate Master focus level only when hovering outside the puzzle board.

## [0.11.0] - 2026-10-22

### Improved

- Hide the Master surroundings after eighteen seconds; hovering the board restores the previous focus level.

## [0.10.43] - 2026-10-22

### Improved

- Keep Master surroundings dim during board activity; only outside interactions restore full opacity.

## [0.10.42] - 2026-10-22

### Improved

- Added a deeper Master focus mode after twelve seconds without board activity.

## [0.10.41] - 2026-10-22

### Improved

- Keep Master surroundings dim while the player interacts with the puzzle board.

## [0.10.40] - 2026-10-22

### Improved

- Extended Master focus mode to dim the control rail and session details, and keep the interface subdued until the next interaction.

## [0.10.39] - 2026-10-22

### Improved

- Added a subtle Master focus mode that dims surrounding interface after a pause and restores it on interaction.

## [0.10.38] - 2026-10-21

### Improved

- Harmonized full-page loading states across leaderboards, player profiles, and admin pages, with a calendar-shaped placeholder.

## [0.10.37] - 2026-10-21

### Improved

- Reworked puzzle loading with a theme-aware board frame and hid game controls until the pieces are ready.

## [0.10.36] - 2026-10-21

### Improved

- Animated the selected piece outline between brand blue and coral so it stays distinct over blue artwork.

## [0.10.35] - 2026-10-21

### Improved

- Replaced the selected puzzle piece's yellow and coral frame with a subtle animated blue outline.

## [0.10.34] - 2026-10-21

### Fixed

- Limited the center-out piece entrance to the initial board reveal so piece swaps no longer replay the opacity animation, while keeping their movement transition.

## [0.10.33] - 2026-10-21

### Improved

- Reduced the contrast of Master puzzle borders in dark mode.

## [0.10.32] - 2026-10-21

### Improved

- Matched the puzzle board reveal background to the active theme before the grid fades in.

## [0.10.31] - 2026-10-21

### Fixed

- Removed duplicate native tooltips from puzzle controls while keeping the custom tooltips.

## [0.10.30] - 2026-10-21

### Improved

- Changed the puzzle-piece entrance to reveal tiles from the center outward over about two seconds on the Master board.

## [0.10.29] - 2026-10-21

### Improved

- Added a quick staggered entrance for puzzle pieces, with reduced-motion support.

## [0.10.28] - 2026-10-21

### Improved

- Framed gameplay boards with a paper mat, a dark border, and a subtle yellow offset shadow that adapts on mobile.

## [0.10.27] - 2026-10-21

### Improved

- Improved account recovery and signup forms, and kept password-reset and return navigation within the correct account flow.

## [0.10.26] - 2026-10-21

### Improved

- Inset and shadowed the small floating reference image so it stands out from the puzzle board without clipping its shadow.

## [0.10.25] - 2026-10-21

### Improved

- Simplified the account sign-in page and corrected the layout of its form fields and primary action.

## [0.10.24] - 2026-10-21

### Improved

- Made the floating reference image expand over the puzzle with an animated transition and added a discreet link to the original illustration.

## [0.10.23] - 2026-10-21

### Improved

- Removed the Master leave confirmation and flush pending saves when navigating away.

## [0.10.22] - 2026-10-21

### Improved

- Replaced the persistent Master sync sentence with a compact ranked badge and a save indicator shown only during active requests; removed the standalone abandon action.

## [0.10.21] - 2026-10-21

### Improved

- Focused daily and Master gameplay around the board, with puzzle details in the header and a floating reference preview.
- Replaced Master placement checkmarks with a shared outline around correctly placed groups of pieces.

## [0.10.20] - 2026-10-21

### Improved

- Put the weekly Master board first, removed secondary copy from the play header, and unified its game controls.

## [0.10.19] - 2026-10-21

### Improved

- Reworked the weekly Master play page around a centered board, vertical desktop controls, and a collapsible reference image, with a compact gameplay header.

## [0.10.18] - 2026-10-21

### Improved

- Aligned the signed-in account avatar beside “Mon espace” in the daily puzzle navigation menu, using the avatar in place of the generic icon.

## [0.10.17] - 2026-10-21

### Improved

- Animated the desktop puzzle's shift when the reference image opens or closes, and removed the mobile preview frame while placing its illustration link below the image.

## [0.10.16] - 2026-10-21

### Improved

- Centered the daily puzzle while its reference is hidden, shifted it left when the reference opens, and removed the preview's yellow background.

## [0.10.15] - 2026-10-21

### Improved

- Moved the daily puzzle reference image into a side panel on desktop and kept it below the board on smaller screens.

## [0.10.14] - 2026-10-21

### Improved

- Matched the completion-screen sound and restart controls to their neighboring buttons in size and alignment.

## [0.10.13] - 2026-10-21

### Improved

- Changed the puzzle sound and restart icon buttons to square corners.

## [0.10.12] - 2026-10-21

### Fixed

- Prevented a DOM insertion error during navigation to and from the daily puzzle by avoiding the delayed `out-in` page transition.

## [0.10.11] - 2026-10-20

### Improved

- Put the daily puzzle first in a compact gameplay view with a viewport-fitted board and collapsible reference image.

## [0.10.10] - 2026-10-20

### Improved

- Bring the stepped cards closer together on hover and use the same mark for the favicon.

## [0.10.9] - 2026-10-20

### Fixed

- Improved text and border contrast on the weekly Master feature in dark mode.

## [0.10.8] - 2026-10-20

### Improved

- Arrange the brand mark as a stepped stack of square cards.

## [0.10.7] - 2026-10-20

### Improved

- Hide the illustration source link when the reference image is hidden during daily play.

## [0.10.6] - 2026-10-20

### Improved

- Refined the top-bar brand mark with squarer, more angular cards and individual shadows.

## [0.10.5] - 2026-10-20

### Improved

- Keep the desktop account avatar and label on one line in the top navigation.

## [0.10.4] - 2026-10-20

### Improved

- Hide the mobile header and bottom navigation while scrolling down, and reveal them when scrolling up or reaching a page edge.

## [0.10.3] - 2026-10-20

### Improved

- Replaced the crowded mobile header navigation with a bottom navigation bar, hidden while playing.

## [0.10.2] - 2026-10-20

### Improved

- Separated the secondary archive link from the primary replay button on the completion screen.

## [0.10.1] - 2026-10-20

### Improved

- Made replaying a previously completed puzzle the primary action when reopening it.

## [0.10.0] - 2026-10-20

### Added

- Added a saved account language preference, with a matching shortcut in the header and an option in account settings.

## [0.9.4] - 2026-10-20

### Changed

- Matched the Admin button press feedback and popup transitions to the theme selector.

## [0.9.3] - 2026-10-20

### Changed

- Grouped the admin calendar and Master editor under one Admin menu.

## [0.9.2] - 2026-10-20

### Fixed

- Fixed the admin shortcut to the weekly Master and distinguished it from the public Master link.

## [0.9.1] - 2026-10-20

### Fixed

- Restored two-finger pinch zoom and panning on the weekly Master board on mobile.

## [0.9.0] - 2026-10-20

### Added

- Added the weekly Master with an admin-configurable square illustration, 16 × 16 or 20 × 20 grid, a ranked attempt per account, practice retries, and a weekly leaderboard.
- Added zoom and pan controls for the Master board, plus explicit confirmation before abandoning or resetting a ranked run.

### Changed

- Adjusted the Master board and mobile navigation to keep the puzzle usable on narrow and short screens.

## [0.8.0] - 2026-10-19

### Added

- Expanded daily puzzle difficulties to 36, 49, and 64 pieces, with a searchable Una UI combobox in the admin editor.

## [0.7.0] - 2026-10-19

### Added

- Custom Tronche avatar palettes, including import from a playground URL, with account-level persistence.

## [0.6.5] - 2026-10-18

### Changed

- Increased the spacing above account navigation and moved its component-specific styles into its Vue component.

## [0.6.4] - 2026-10-18

### Changed

- Added more space between the main navigation divider and the account return link.

## [0.6.3] - 2026-10-18

### Changed

- Kept account navigation mounted across the progress and settings pages and visible while scrolling.

## [0.6.2] - 2026-10-18

### Changed

- Removed the card frame from account settings and aligned the opening navigation on both account pages.

## [0.6.1] - 2026-10-18

### Changed

- Matched the Settings content width to the My account page.

## [0.6.0] - 2026-10-18

### Changed

- Added shared account navigation and moved public-name and historical-profile controls into a dedicated profile section in Settings.

## [0.5.2] - 2026-10-18

### Changed

- Simplified the avatar helper text in French and English.

## [0.5.1] - 2026-10-18

### Changed

- Reflowed account avatar choices into a responsive grid with larger previews and touch targets.

## [0.5.0] - 2026-10-18

### Added

- Account preferences for the reference image, reduced motion, sound, and effect volume, with a local fallback for guests.
- A keyboard shortcut (`A`) to toggle the reference image while playing, outside text fields.
- Optional Tronche avatars for signed-in accounts.
- Zimablue illustration descriptions saved with puzzles and shown on the completion screen.

## [0.4.0] - 2026-10-18

### Added

- Versioned puzzle attempts bound to stable daily or weekly puzzle IDs and rectangular grid dimensions, with support for up to 1,024 pieces.
- Weekly Master puzzle data storage for localized content, layout, and optional landscape, portrait, and square image variants.
- Automated tests for attempt encoding, replay verification, puzzle identity, and layout limits.

### Changed

- Account and device saves now use attempt format v2. Existing v1 saved sessions are invalidated by the D1 migration.
- Puzzle boards, score summaries, and player statistics now use row and column dimensions.

## [0.3.2] - 2026-10-18

### Changed

- Removed the white accent line from the blue card in the brand mark.

## [0.3.1] - 2026-10-18

### Added

- Direct home link on the puzzle completion screen.

## [0.3.0] - 2026-10-18

### Added

- Automatic puzzle-session saves for guests on their device and for signed-in players across devices.
- Periodic session synchronization with revision checks and a notice when a newer save replaces the current board.

## [0.2.0] - 2026-10-18

### Added

- Historical verified leaderboards for each published puzzle, with participant and score metrics.
- Private cumulative player statistics and an explicitly opt-in public profile.

## [0.1.1] - 2026-10-18

### Changed

- Simplified the completion screen actions and reduced visual button density.

## [0.1.0] - 2026-10-18

### Added

- Verified daily leaderboard and localized About page.
- Admin dashboard for completion and verified-score metrics.
- Animated loading screen using the project logo.
- Takumi renderer dependency for Nuxt OG image generation.
- Display the current app version in the site footer.
