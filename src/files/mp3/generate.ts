/*
 * @poppinss/file-generator
 *
 * (c) Poppinss
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { createGenerator } from '../utils.ts'

// MPEG-1 Layer III frame header (128 kbps, 44.1 kHz).
const initialBytes = Buffer.from([0xff, 0xfb, 0x90, 0x64])

/** Generate a fake MP3 file for the given file size. */
export const generateMp3 = createGenerator('mp3', 'audio/mpeg', initialBytes)
