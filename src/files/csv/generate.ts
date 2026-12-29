/*
 * @poppinss/file-generator
 *
 * (c) Poppinss
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { createGenerator } from '../utils.ts'

const initialBytes = Buffer.from('h1,h2,h3\nr1c1,r1c2,r1c3\nr2c1,r2c2,r2c3')

/**
 * Generates a fake csv file for the given file size.
 *
 * @example
 * generateCsv(1000 * 1000 * 2, 'foo.csv')
 */
export const generateCsv = createGenerator('csv', 'text/csv', initialBytes)
