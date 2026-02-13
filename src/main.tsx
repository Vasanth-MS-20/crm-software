import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './app/store.ts'
import { ClerkWrapper } from './auth/Clerk.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // 1. Import
import { ReactQueryDevtools } from '@tanstack/react-query-devtools' // Optional: Devtools
import { BrowserRouter } from 'react-router-dom'

// 2. Create a client instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes (optional config)
      retry: 1,
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkWrapper>
      <QueryClientProvider client={queryClient}>
        <Provider store={ store }>
          <BrowserRouter>
            <Suspense fallback={<div>Loading...</div>}>
              <App />
            </Suspense>
          </BrowserRouter>
        </Provider>
      <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ClerkWrapper>
  </StrictMode>,
)
