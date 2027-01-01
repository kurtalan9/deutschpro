import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-ext-400.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-ext-600.css'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-ext-600.css'
import './styles/index.css'
import { liveQuery } from 'dexie'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/router'
import { getSettings } from './data/repo'
import { audio } from './services/audio'
import { prepareStorage } from './services/device'
import { recordings } from './services/recordings'

audio.init()
audio.attachRecordings(recordings)
liveQuery(() => getSettings()).subscribe({
  next: (s) => audio.setSource(s.voiceSource === 'device' ? 'device' : 'app'),
  error: (error) => console.error('Ses ayarı okunamadı', error),
})
void prepareStorage()

const root = document.getElementById('root')
if (!root) throw new Error('#root bulunamadı')
createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
