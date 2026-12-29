/*
 * @poppinss/file-generator
 *
 * (c) Poppinss
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { createGenerator } from '../utils.ts'

// PCM WAV header for a mono 8-bit, 8 kHz stream with no sample data.
const initialBytes = Buffer.alloc(44)
initialBytes.write('RIFF', 0, 'ascii')
initialBytes.writeUInt32LE(initialBytes.length - 8, 4)
initialBytes.write('WAVEfmt ', 8, 'ascii')
initialBytes.writeUInt32LE(16, 16)
initialBytes.writeUInt16LE(1, 20)
initialBytes.writeUInt16LE(1, 22)
initialBytes.writeUInt32LE(8000, 24)
initialBytes.writeUInt32LE(8000, 28)
initialBytes.writeUInt16LE(1, 32)
initialBytes.writeUInt16LE(8, 34)
initialBytes.write('data', 36, 'ascii')

/** Generate a fake WAV file for the given file size. */
export const generateWav = createGenerator('wav', 'audio/wav', initialBytes)
