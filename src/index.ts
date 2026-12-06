import { definePreviewAddon } from 'storybook/internal/csf'

import addonAnnotations from './preview'
import type { Globals, Options } from './utils'

export default () =>
  definePreviewAddon<{
    parameters: { playroom?: Options }
    globals: { playroom?: Globals | false }
  }>(addonAnnotations)
