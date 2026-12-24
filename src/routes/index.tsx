import { createFileRoute } from '@tanstack/react-router'
import { RecipePage } from '../components/RecipePage'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return <RecipePage />
}
