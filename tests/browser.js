// Playwright CLI run-code script. Start in a fresh CLI session at the local app URL.
// The CLI requires a bare expression without a leading semicolon.
// prettier-ignore
async (page) => {
  await page.goto(new URL('/', page.url()).href)
  await page.reload()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const errors = []
  const onError = (error) => errors.push(error.message)
  page.on('pageerror', onError)
  const check = (condition, message) => {
    if (!condition) throw Error(message)
  }
  const btn = (name) => page.getByRole('button', { name, exact: true })
  const link = (name) => page.getByRole('link', { name, exact: true })
  const slider = page.getByRole('slider', { name: 'Seek to step' })
  const bars = page.locator('.chart')
  const assertCharts = async (count) => {
    await bars.nth(count - 1).waitFor()
    check((await bars.count()) === count, 'Unexpected number of charts')
    for (const chart of await bars.all()) {
      const height = await chart
        .locator('.bar')
        .evaluateAll((nodes) => Math.max(...nodes.map((n) => n.clientHeight)))
      check(height > 80, 'Chart collapsed on ' + page.url())
    }
  }
  const assertLayout = async () => {
    const overflow = await page
      .locator('body')
      .evaluate((body) => body.scrollWidth - body.clientWidth)
    check(overflow <= 1, 'Horizontal overflow on ' + page.url())
  }
  await page.setViewportSize({ width: 1366, height: 768 })
  const home = new URL('/', page.url()).href
  await page.goto(home + '#visualizer/radix')
  await page.waitForURL(home + 'sort/radix', {timeout: 5000})
  await page.reload()
  await page.getByRole('heading', {name: 'Radix Sort'}).waitFor({timeout: 5000})
  await link('SortLab').click()
  check(page.url() === home, 'Brand link must go to the site root')
  await page.goBack()
  check(page.url() === home + 'sort/radix', 'Back should restore the lesson')
  await page.goForward()
  check(page.url() === home, 'Forward should return to the homepage')
  await page.goto(home + '#visualizer')
  await page.waitForURL(home, {timeout: 5000})
  await page.reload()
  await link('Learn').click()
  check(page.url() === home + 'learn', 'Learn should have a clean URL')
  await link('Visualizer').click()
  check(page.url() === home, 'Visualizer must return to the site root')
  await btn('Play').waitFor()
  await assertCharts(1)
  check((await btn('Play').boundingBox()).y < 723, 'Playback hidden below fold')
  await btn('Edit array').click()
  const input = page.getByRole('textbox', { name: 'Array values' })
  await input.fill('3, 1, 0')
  await btn('Apply array').click()
  await page.getByRole('alert').waitFor()
  await input.fill('9, 1, 6, 3')
  await btn('Apply array').click()
  await btn('Next step (→)').click()
  check((await bars.getAttribute('aria-label')).startsWith('Array 1, 9, 6, 3.'), 'Step failed')
  await page.keyboard.press('ArrowLeft')
  check((await slider.inputValue()) === '0', 'Keyboard rewind failed')
  await btn('Play').click()
  await btn('Pause').click()
  const paused = await slider.inputValue()
  await page.waitForTimeout(700)
  check((await slider.inputValue()) === paused, 'Pause failed')
  await btn('Expand chart').click()
  await page.keyboard.press('Escape')
  await btn('Expand chart').waitFor()
  await page.getByRole('combobox', { name: 'Speed' }).selectOption('16')
  const language = page.getByRole('combobox', { name: 'Code language' })
  for (const id of [
    'bubble',
    'selection',
    'insertion',
    'merge',
    'quick',
    'heap',
    'counting',
    'radix',
  ]) {
    await page.getByRole('combobox', { name: 'Choose algorithm' }).selectOption(id)
    if(id === 'bubble') await btn('JavaScript').click()
    else await btn('Python').waitFor({timeout:2500})
    for(const name of ['JavaScript', 'Java', 'C++', 'Python']){
      if(await language.inputValue() !== name) await language.selectOption(name)
      const text = await page.locator('code').textContent()
      const signature = name === 'Python' ? 'def '+id+'_sort' :
        name === 'JavaScript' ? 'function '+id+'Sort' : 'void '+id+'Sort'
      check(text.includes(signature),name+' example missing for '+id)
      if(name==='C++') check(text.includes('#include <vector>'),'C++ header escaped incorrectly')
      if(name==='Java') check(text.includes('public class Main'),'Missing Java class')
    }
    await btn('Expand code').click()
    const expanded = page.getByRole('dialog')
    check((await expanded.locator('code').textContent()).includes('def '+id+'_sort'),'Wrong expanded program')
    await page.keyboard.press('Escape')
    await expanded.waitFor({state:'hidden'})
    await btn('Pseudocode').click()
    await page.locator('code .current').waitFor()
    await page.locator('#play').click()
    await btn('Replay').waitFor({ timeout: 5000 })
    check(
      (await bars.getAttribute('aria-label')).startsWith('Array 1, 3, 6, 9.'),
      'Incorrect playback for ' + id,
    )
  }
  await link('Compare').click()
  await assertCharts(2)
  await slider.press('End')
  await btn('Replay').waitFor()
  for (const chart of await bars.all()) {
    check(
      (await chart.getAttribute('aria-label')).startsWith('Array 1, 3, 6, 9.'),
      'Comparison mismatch',
    )
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await assertCharts(2)
  await assertLayout()
  await link('Practice').click()
  await page.getByRole('link', { name: /Bubble Sort/ }).click()
  for (const answer of [
    '[2, 3, 1, 4]',
    'A pass with no swaps',
    'Only strictly larger neighbors move right',
    '10',
  ]) {
    await btn(answer).click()
    await page.getByText('Correct!', { exact: true }).waitFor()
    await btn(answer === '10' ? 'See results' : 'Next question').click()
  }
  await page.getByText('4 of 4 correct').waitFor()
  await page.getByRole('navigation').getByRole('link', { name: 'Learn' }).click()
  await assertLayout()
  await link('Glossary').click()
  await assertLayout()
  await link('My progress').click()
  await page.reload()
  await page.getByRole('row', { name: /Bubble Sort Completed 100%/ }).waitFor()
  await assertLayout()
  await btn('Switch to light theme').click()
  await page.reload()
  await btn('Switch to dark theme').waitFor()
  await link('Visualizer').click()
  await btn('Play').waitFor()
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    if(await language.inputValue() !== 'JavaScript') await language.selectOption('JavaScript')
    check(await page.locator('.tabs').evaluate(el=>el.scrollWidth<=el.clientWidth),'Code controls overflow at '+width)
    await assertCharts(1)
    await assertLayout()
  }
  await btn('Switch to dark theme').click()
  page.off('pageerror', onError)
  check(errors.length === 0, errors.join('\n'))
  return 'Passed playback for all eight algorithms, compare, validation, keyboard, quiz, persistence, themes and five viewport widths.'
}
