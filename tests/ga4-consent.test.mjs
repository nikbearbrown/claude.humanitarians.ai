import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
import test from 'node:test'

const origin = 'https://claude.humanitarians.ai'
const id = 'G-X79V5TCHN4'
const routes = ["/", "/about", "/criteria", "/books", "/essays", "/projects", "/talks", "/tools", "/videos"]
const html = readFileSync('public/analytics/ga4-bridge.html', 'utf8')
const component = readFileSync('components/OptionalPageAnalytics.tsx', 'utf8')
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]

function makeFrame(options = {}) {
  const callbacks = new Map()
  const loaded = []
  const window = {
    parent: options.parent ?? {},
    location: { origin, search: options.search ?? '', hash: '' },
    addEventListener: (event, fn) => callbacks.set(event, fn),
    removeEventListener: event => callbacks.delete(event),
  }
  if (options.direct) window.parent = window
  const document = {
    referrer: options.referrer ?? '',
    head: { appendChild: script => loaded.push(script) },
    createElement: () => ({}),
  }
  runInNewContext(script, { window, document })
  const send = (message = {}, sender = {}) => callbacks.get('message')?.({
    origin, source: window.parent,
    data: { type: 'hai-public-page-view-v1', path: '/', ...message },
    ...sender,
  })
  return { send, loaded, window, callbacks }
}

test('parent and bridge have identical route and host boundaries', () => {
  assert.deepEqual(JSON.parse(component.match(/PUBLIC_PAGES = new Set\((.*?)\)/)[1]), routes)
  assert.deepEqual(JSON.parse(script.match(/paths = new Set\((.*?)\)/)[1]), routes)
  assert.ok(component.includes("const SITE_ORIGIN = '" + origin + "'"))
  assert.ok(component.includes('NEXT_PUBLIC_ENABLE_GOOGLE_ANALYTICS'))
  assert.ok(component.includes('sandbox="allow-scripts"'))
  assert.ok(component.includes('referrerPolicy="no-referrer"'))
  assert.ok(component.includes('globalPrivacyControl'))
  assert.ok(component.includes('doNotTrack'))
})

test('no Google bootstrap without an authorized parent message and exact route', () => {
  for (const options of [{}, { direct: true }, { search: '?reset=secret' }, { referrer: 'https://referral.invalid/?token=secret' }]) {
    const frame = makeFrame(options)
    assert.equal(frame.loaded.length, 0)
    if (options.direct || options.search || options.referrer) frame.send()
    else {
      frame.send({ path: '/admin' })
      frame.send({ path: '/login' })
      frame.send({ path: '/password/reset' })
      frame.send({ path: '/?email=someone%40example.test' })
      frame.send({ path: '/#secret' })
      frame.send({}, { source: {} })
      frame.send({}, { origin: 'https://another-site.invalid' })
    }
    assert.equal(frame.loaded.length, 0)
    assert.equal(frame.window.dataLayer, undefined)
  }
})

test('an allowed message emits one explicit, stripped page view with ads disabled', () => {
  for (const path of routes) {
    const frame = makeFrame()
    frame.send({ path, page_referrer: 'https://private.invalid/?secret=1', form: 'secret', search: 'secret' })
    frame.send({ path })
    assert.equal(frame.loaded.length, 1)
    assert.equal(frame.loaded[0].referrerPolicy, 'no-referrer')
    assert.equal(frame.loaded[0].src, 'https://www.googletagmanager.com/gtag/js?id=' + id)
    const rows = JSON.parse(JSON.stringify(frame.window.dataLayer.map(args => Array.from(args))))
    const config = rows.find(args => args[0] === 'config')[2]
    assert.equal(config.send_page_view, false)
    assert.equal(config.allow_google_signals, false)
    assert.equal(config.allow_ad_personalization_signals, false)
    for (const [command, , consent] of rows.filter(args => args[0] === 'consent')) {
      assert.equal(command, 'consent')
      for (const key of ['ad_storage', 'ad_user_data', 'ad_personalization']) assert.equal(consent[key], 'denied')
    }
    const views = rows.filter(args => args[0] === 'event')
    assert.deepEqual(views, [['event', 'page_view', { send_to: id, page_location: origin + path, page_referrer: '', page_title: path }]])
  }
})
