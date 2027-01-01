import { createHashRouter, Navigate } from 'react-router'
import { ArticlePage } from '../features/articles/ArticlePage'
import { CurriculumPage } from '../features/curriculum/CurriculumPage'
import { LearnPage } from '../features/curriculum/LearnPage'
import { UnitPage } from '../features/curriculum/UnitPage'
import { UnitPracticePage } from '../features/curriculum/UnitPracticePage'
import { GrammarPage } from '../features/grammar/GrammarPage'
import { LessonPage, LessonQuizPage } from '../features/grammar/LessonPage'
import { CoachPage } from '../features/coach/CoachPage'
import { DictionaryPage } from '../features/dictionary/DictionaryPage'
import { HomePage } from '../features/home/HomePage'
import { ReadingListPage } from '../features/reading/ReadingListPage'
import { ReadingPage, ReadingQuizPage } from '../features/reading/ReadingPage'
import { ShadowingPage } from '../features/reading/ShadowingPage'
import { ReviewPage } from '../features/review/ReviewPage'
import { ReviewSessionPage } from '../features/review/ReviewSessionPage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { AppShell } from './AppShell'
import { ErrorPage } from './ErrorPage'

export const router = createHashRouter([
  {
    element: <AppShell />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/mufredat', element: <CurriculumPage /> },
      { path: '/unite/:id', element: <UnitPage /> },
      { path: '/gramer', element: <GrammarPage /> },
      { path: '/gramer/:id', element: <LessonPage /> },
      { path: '/tekrar', element: <ReviewPage /> },
      { path: '/okuma', element: <ReadingListPage /> },
      { path: '/okuma/:id', element: <ReadingPage /> },
      { path: '/ayarlar', element: <SettingsPage /> },
      { path: '/sozluk', element: <DictionaryPage /> },
    ],
  },
  {
    errorElement: <ErrorPage />,
    children: [
      { path: '/unite/:id/kartlar', element: <LearnPage /> },
      { path: '/unite/:id/:practice', element: <UnitPracticePage /> },
      { path: '/gramer/:id/sinav', element: <LessonQuizPage /> },
      { path: '/okuma/:id/sorular', element: <ReadingQuizPage /> },
      { path: '/seans/:kind', element: <ReviewSessionPage /> },
      { path: '/koc', element: <CoachPage /> },
      { path: '/artikel', element: <ArticlePage /> },
      { path: '/golgeleme/:id', element: <ShadowingPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
