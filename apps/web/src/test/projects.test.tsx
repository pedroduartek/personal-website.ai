import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import CasasIluminadasProjectPage from '../features/projects/CasasIluminadasProjectPage'
import DuartekProjectPage from '../features/projects/DuartekProjectPage'
import FinplanProjectPage from '../features/projects/FinplanProjectPage'
import HomeAssistantProjectPage from '../features/projects/HomeAssistantProjectPage'
import OurivesariaRinchoaProjectPage from '../features/projects/OurivesariaRinchoaProjectPage'

describe('DuartekProjectPage', () => {
  it('renders DUARTEK project page with links', () => {
    render(
      <MemoryRouter initialEntries={['/projects/duartek']}>
        <Routes>
          <Route path="/projects/duartek" element={<DuartekProjectPage />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /DUARTEK/i, level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /visit live site/i }),
    ).toHaveAttribute('href', 'https://www.duartek.pt')
    expect(
      screen.queryByRole('link', { name: /source on github/i }),
    ).not.toBeInTheDocument()
  })
})

describe('HomeAssistantProjectPage', () => {
  it('renders Home Assistant project page', () => {
    render(
      <MemoryRouter initialEntries={['/projects/home-assistant']}>
        <Routes>
          <Route
            path="/projects/home-assistant"
            element={<HomeAssistantProjectPage />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByText(/Home Assistant: Local-First Smart Home/),
    ).toBeInTheDocument()
  })

  it('renders Ourivesaria Rinchoa project page', () => {
    render(
      <MemoryRouter initialEntries={['/projects/ourivesaria-rinchoa']}>
        <Routes>
          <Route
            path="/projects/ourivesaria-rinchoa"
            element={<OurivesariaRinchoaProjectPage />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText(/Ourivesaria Rinchoa Website/)).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /visit live site/i }),
    ).toHaveAttribute('href', 'https://ourivesariarinchoa.pt')
    expect(
      screen.getByRole('link', { name: /view repository on github/i }),
    ).toHaveAttribute(
      'href',
      'https://github.com/pedroduartek/ourivesaria-rinchoa',
    )
    expect(
      screen.getByRole('link', { name: /open ourivesaria rinchoa homepage/i }),
    ).toHaveAttribute('href', 'https://ourivesariarinchoa.pt')
    expect(
      screen.queryByText(/repository stays private/i),
    ).not.toBeInTheDocument()
  })
})

describe('CasasIluminadasProjectPage', () => {
  it('renders the Casas Iluminadas project page with links', () => {
    render(
      <MemoryRouter initialEntries={['/projects/casas-iluminadas']}>
        <Routes>
          <Route
            path="/projects/casas-iluminadas"
            element={<CasasIluminadasProjectPage />}
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /Casas Iluminadas/i, level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /visit live site/i }),
    ).toHaveAttribute('href', 'https://casasiluminadas.com')
    expect(
      screen.getByRole('link', { name: /view repository on github/i }),
    ).toHaveAttribute(
      'href',
      'https://github.com/pedroduartek/casas-iluminadas',
    )
  })
})

describe('project pages', () => {
  it('has a sitemap entry and a route for every project', async () => {
    const { projects } = await import('../content/projects')
    const { router } = await import('../app/router')
    const { default: sitemap } = await import('../../public/sitemap.xml?raw')
    const paths = router.routes[0].children?.map((route) => route.path)
    for (const { slug } of projects) {
      expect(sitemap).toContain(`/projects/${slug}<`)
      expect(paths).toContain(`projects/${slug}`)
    }
  })

  it('renders the Finplan page with its repository', () => {
    render(
      <MemoryRouter>
        <FinplanProjectPage />
      </MemoryRouter>,
    )
    expect(
      screen.getByRole('heading', { name: 'Finplan', level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /view repository on github/i }),
    ).toHaveAttribute('href', 'https://github.com/pedroduartek/finplan')
  })

  it('shows how a project changed, with the images of before and now', () => {
    render(
      <MemoryRouter>
        <HomeAssistantProjectPage />
      </MemoryRouter>,
    )
    expect(
      screen.getByRole('heading', { name: 'How It Changed' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Before')).toBeInTheDocument()
    expect(screen.getByText('Now')).toBeInTheDocument()
  })
})
