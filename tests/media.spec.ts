/*
 * @poppinss/file-generator
 *
 * (c) Poppinss
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { test } from '@japa/runner'
import { fileTypeFromBuffer } from 'file-type'
import fileGenerator from '../index.ts'

const formats = [
  { generate: fileGenerator.generateMp3, ext: 'mp3', mime: 'audio/mpeg' },
  { generate: fileGenerator.generateMp4, ext: 'mp4', mime: 'video/mp4' },
  { generate: fileGenerator.generateWav, ext: 'wav', mime: 'audio/wav' },
]

test.group('Media files', () => {
  test('generate a {ext} file')
    .with(formats)
    .run(async ({ assert }, { generate, ext, mime }) => {
      const file = await generate(2048)
      const otherFile = await generate(2048)

      assert.equal(file.mime, mime)
      assert.equal(file.size, 2048)
      assert.equal(file.contents.length, file.size)
      assert.isTrue(file.name.endsWith(`.${ext}`))
      assert.notEqual(file.name, otherFile.name)
      assert.deepEqual(await fileTypeFromBuffer(file.contents), { ext, mime })
    })

  test('generate a {ext} file with a custom name')
    .with(formats)
    .run(async ({ assert }, { generate, ext }) => {
      const file = await generate('1kb', `sample.${ext}`)

      assert.equal(file.name, `sample.${ext}`)
      assert.equal(file.size, 1024)
    })

  test('preserve the {ext} header for small sizes')
    .with(formats)
    .run(async ({ assert }, { generate, ext, mime }) => {
      const file = await generate(1)

      assert.isAbove(file.size, 1)
      assert.equal(file.contents.length, file.size)
      assert.deepEqual(await fileTypeFromBuffer(file.contents), { ext, mime })
    })
})
