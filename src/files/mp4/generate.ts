/*
 * @poppinss/file-generator
 *
 * (c) Poppinss
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { createGenerator } from '../utils.ts'

// A minimal ISO Base Media File Type Box identifying an MP4 container.
const initialBytes = Buffer.alloc(24)
initialBytes.writeUInt32BE(initialBytes.length, 0)
initialBytes.write('ftypmp42', 4, 'ascii')
initialBytes.write('isommp42', 16, 'ascii')

/** Generate a fake MP4 file for the given file size. */
export const generateMp4 = createGenerator('mp4', 'video/mp4', initialBytes)
