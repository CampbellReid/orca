import { StyleSheet } from 'react-native'
import { feedback, radii, spacing, typography } from '../../../theme/mobile-theme'
import { themedStyleSheet } from '../../../theme/themed-styles'
import { composerInputStylesSheet } from '../../../components/composer-input/composer-input-styles'

const KEY_HEIGHT = 36
const KEY_ROW_HEIGHT = 44
const KEY_GAP = spacing.sm
// One key holds all four arrows as square segments, so they fit on screen next to Esc, Tab, Ctrl and Alt.
const ARROW_SEGMENT_WIDTH = KEY_HEIGHT
const KEY_RADIUS = radii.control
/** The fade where the scrolling keys pass under the pinned ⋯. */
export const KEY_FADE = spacing.lg
// The smart group wraps its keys with this much room on each side, inside the same row.
const SMART_GROUP_INSET = spacing.xs

/** An arrow segment's touch box: the row's height, and halfway into the gap on the cluster's ends. */
export const TERMINAL_ARROW_HIT_SLOP = {
  top: (KEY_ROW_HEIGHT - KEY_HEIGHT) / 2,
  bottom: (KEY_ROW_HEIGHT - KEY_HEIGHT) / 2
} as const

/** Grows each key to the row's height and halfway into its neighbours' gaps. */
export const TERMINAL_KEY_HIT_SLOP = {
  top: (KEY_ROW_HEIGHT - KEY_HEIGHT) / 2,
  bottom: (KEY_ROW_HEIGHT - KEY_HEIGHT) / 2,
  left: KEY_GAP / 2,
  right: KEY_GAP / 2
} as const

const key = {
  height: KEY_HEIGHT,
  minWidth: KEY_HEIGHT,
  paddingHorizontal: 9,
  borderRadius: KEY_RADIUS,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 5
} as const

// The chat composer's bottom on the session ground: key caps float above the same pill, no bar.
export const terminalDockStylesSheet = themedStyleSheet((colors, scheme) => ({
  dock: {
    zIndex: 20,
    paddingTop: spacing.xsm,
    backgroundColor: colors.chatCanvas
  },
  inputBar: {
    ...composerInputStylesSheet.resolve(scheme).pillBox,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm
  },
  keyRow: {
    height: KEY_ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: KEY_GAP,
    paddingRight: spacing.md,
    marginBottom: spacing.xs
  },
  keyScroll: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch'
  },
  keyScrollView: {
    flex: 1
  },
  // Keys scroll to the screen edge but rest on the pill's left edge, and the last one clears the fade.
  keyScrollContent: {
    alignItems: 'center',
    gap: KEY_GAP,
    paddingLeft: spacing.md,
    paddingRight: KEY_FADE,
    paddingVertical: (KEY_ROW_HEIGHT - KEY_HEIGHT) / 2
  },
  key: {
    ...key,
    backgroundColor: colors.bgRaised
  },
  arrowCluster: {
    height: KEY_HEIGHT,
    flexDirection: 'row',
    borderRadius: KEY_RADIUS,
    backgroundColor: colors.bgRaised,
    overflow: 'hidden'
  },
  arrowKey: {
    width: ARROW_SEGMENT_WIDTH,
    height: KEY_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  },
  arrowKeyDivided: {
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: colors.translucentFill
  },
  arrowKeyPressed: {
    backgroundColor: colors.translucentFill
  },
  // The user's own keys from Settings, told apart from the built-in ones.
  customKey: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.composerBorder
  },
  keyText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '500',
    fontFamily: typography.monoFamily
  },
  keyPressed: {
    opacity: feedback.pressedOpacity
  },
  // A Shift, Ctrl or Alt latch armed for the next key, and one locked on (the Duo rail's look).
  // A border on every latch, so arming one doesn't widen it.
  keyLatch: {
    borderWidth: 1,
    borderColor: 'transparent'
  },
  keyLatched: {
    borderColor: colors.textPrimary
  },
  keyLocked: {
    backgroundColor: colors.textPrimary
  },
  keyTextLocked: {
    color: colors.bgBase
  },
  smartGroup: {
    height: KEY_HEIGHT + SMART_GROUP_INSET * 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SMART_GROUP_INSET,
    paddingLeft: spacing.sm,
    paddingRight: SMART_GROUP_INSET,
    borderRadius: KEY_RADIUS + SMART_GROUP_INSET,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.composerBorder,
    backgroundColor: colors.composerSurface
  },
  smartDivider: {
    width: StyleSheet.hairlineWidth,
    height: KEY_HEIGHT - spacing.sm,
    backgroundColor: colors.translucentFill
  },
  smartKeyStack: {
    alignItems: 'center'
  },
  smartKeyWord: {
    color: colors.textPrimary,
    fontSize: typography.metaSize,
    fontWeight: '600'
  },
  smartKeyCombo: {
    color: colors.textSecondary,
    fontSize: 10,
    fontFamily: typography.monoFamily
  },
  // The prompt's accept key, in the app's filled primary.
  smartKeyPrimary: {
    backgroundColor: colors.surfaceBright
  },
  smartKeyPrimaryText: {
    color: colors.bgBase
  },
  ghostKey: {
    ...key,
    backgroundColor: 'transparent'
  },
  ghostKeyText: {
    color: colors.textSecondary
  },
  disabled: {
    opacity: feedback.disabledOpacity
  },
  sheetContent: {
    paddingBottom: spacing.lg
  },
  sheetKey: {
    backgroundColor: colors.sheetGroup
  },
  sheetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: KEY_GAP
  }
}))
