import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import Login from '../pages/Login'
import Register from '../pages/Register'
import PackageList from '../pages/PackageList'
import { AuthProvider } from '../context/AuthContext'
import api from '../api/axios'

// Mock the API
vi.mock('../api/axios')

const renderWithRouter = (component) => {
    return render(
        <BrowserRouter>
            <AuthProvider>
                {component}
            </AuthProvider>
        </BrowserRouter>
    )
}

describe('Login Component', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders login form', () => {
        renderWithRouter(<Login />)
        expect(screen.getByText('Welcome Back')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument()
    })

    it('submits login form with valid data', async () => {
        api.post.mockResolvedValueOnce({
            data: { access: 'token123', refresh: 'refresh123' }
        })
        api.get.mockResolvedValueOnce({
            data: { email: 'test@example.com', username: 'testuser' }
        })

        renderWithRouter(<Login />)
        const user = userEvent.setup()

        await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com')
        await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
        await user.click(screen.getByRole('button', { name: /sign in/i }))

        await waitFor(() => {
            expect(api.post).toHaveBeenCalledWith('/auth/login/', {
                email: 'test@example.com',
                password: 'password123'
            })
        })
    })
})

describe('Register Component', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders registration form', () => {
        renderWithRouter(<Register />)
        expect(screen.getByText('Create Account')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('johndoe')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    })

    it('submits registration form', async () => {
        api.post.mockResolvedValueOnce({ data: { id: 1 } })
        api.post.mockResolvedValueOnce({
            data: { access: 'token123', refresh: 'refresh123' }
        })
        api.get.mockResolvedValueOnce({
            data: { email: 'test@example.com', username: 'testuser' }
        })

        renderWithRouter(<Register />)
        const user = userEvent.setup()

        await user.type(screen.getByPlaceholderText('johndoe'), 'testuser')
        await user.type(screen.getByPlaceholderText('you@example.com'), 'test@example.com')
        await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
        await user.click(screen.getByRole('button', { name: /register/i }))

        await waitFor(() => {
            expect(api.post).toHaveBeenCalledWith('/auth/register/', {
                username: 'testuser',
                email: 'test@example.com',
                password: 'password123'
            })
        })
    })
})

describe('PackageList Component', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders package list', async () => {
        const mockPackages = [
            {
                id: 1,
                title: 'Paris Adventure',
                city: 'Paris',
                country: 'France',
                price_per_person: '999.99',
                duration_days: 5,
                images: []
            },
            {
                id: 2,
                title: 'Tokyo Experience',
                city: 'Tokyo',
                country: 'Japan',
                price_per_person: '1299.99',
                duration_days: 7,
                images: []
            }
        ]

        api.get.mockResolvedValueOnce({ data: mockPackages })

        renderWithRouter(<PackageList />)

        await waitFor(() => {
            expect(screen.getByText('Paris Adventure')).toBeInTheDocument()
            expect(screen.getByText('Tokyo Experience')).toBeInTheDocument()
        })
    })

    it('displays package details correctly', async () => {
        const mockPackages = [
            {
                id: 1,
                title: 'Paris Adventure',
                city: 'Paris',
                country: 'France',
                price_per_person: '999.99',
                duration_days: 5,
                images: []
            }
        ]

        api.get.mockResolvedValueOnce({ data: mockPackages })

        renderWithRouter(<PackageList />)

        await waitFor(() => {
            expect(screen.getByText('Paris Adventure')).toBeInTheDocument()
            expect(screen.getByText(/Paris, France/)).toBeInTheDocument()
            expect(screen.getByText(/999\.99/)).toBeInTheDocument()
            expect(screen.getByText('5 Days')).toBeInTheDocument()
        })
    })

    it('shows no image placeholder when package has no images', async () => {
        const mockPackages = [
            {
                id: 1,
                title: 'Paris Adventure',
                city: 'Paris',
                country: 'France',
                price_per_person: '999.99',
                duration_days: 5,
                images: []
            }
        ]

        api.get.mockResolvedValueOnce({ data: mockPackages })

        renderWithRouter(<PackageList />)

        await waitFor(() => {
            expect(screen.getByText('No Image Available')).toBeInTheDocument()
        })
    })
})
