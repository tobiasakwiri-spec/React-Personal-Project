import { queryByText, render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "./App";

const mockStoreInfo = [
{
    id: 1,
    name: "Coffee R Us",
    description: 'The go to store for your coffee needs',
},
];

const mockCoffees = [
    {
        id: 1,
        name: 'Espresso',
        description: 'Concentrated, bold coffee',
        origin: 'Italy',
        price: 15.99,
    },
    {
        id: 2,
        name: 'Kenyan AA',
        description: 'Bright, fruity single-origin roast',
        origin: 'Kenya',
        price: 18.5
    },
];

describe('Coffee R Us Application - Full Feature Suite', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        window.history.pushState({}, '', '/');

        global.fetch = vi.fn((url, Options) =>{
            if (!Options || Options.method === 'GET') {
                if (url.endsWith('/store_info')) {
                    return Promise.resolve({
                        ok: true,
                        json: () => Promise.resolve(mockStoreInfo),
                    });
                }
                if (url.endsWith('/coffee')) {
                    return Promise.resolve({
                        ok: true,
                        json: () => Promise.resolve(mockCoffees),
                    });
                }
            }
            return Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
        });
    });

    //Landing Page Feature (Home.jsx)
    it('renders the Home landing page with store info', async () => {
        render(<App />);

        expect(
            await screen.findByRole('heading', { name: /Welcome to Coffee R Us/i })
        ).toBeInTheDocument();
        expect(
            screen.getByText(/The go to store for your coffee needs/i)
        ).toBeInTheDocument();
    });

    // Client-Side Routing & Product Listing Feature(Navbar.jsx & Shop.jsx)
    it('navigates to Shop and renders all coffee products', async () => {
        const user = userEvent.setup();
        render(<App />);

        await screen.findByRole('heading', { name: /Welcome to Coffee R Us/i });
        await user.click(screen.getByRole('link', { name: /Shop/i }));

        expect(await screen.findByText('Espresso')).toBeInTheDocument();
        expect(screen.getByText('Kenyan AA')).toBeInTheDocument();
    });
     
    //Dynamic Search & Origin Filter Feature (Shop.jsx)
    it('filters coffees dynamically by search text and origin checkbox', async () => {
        const user = userEvent.setup();
    render(<App />);
   
    await screen.findByRole('heading', { name: /Welcome to Coffee R Us/i });
    await user.click(screen.getByRole('link', { name: /Shop/i }));
   
    const searchInput = await screen.findByPlaceholderText('Search');
    await user.type(searchInput, 'Kenyan');

    expect(screen.getByText('Kenyan AA')).toBeInTheDocument();
    expect(screen.queryByText('Espresso')).not.toBeInTheDocument();
  
    //Clear search and filter by origin checkbox
    await user.clear(searchInput);
    await user.click(screen.getByLabelText('Italy'));

    expect(screen.getByText('Espresso')).toBeInTheDocument();
    expect(screen.queryByText('Kenyan AA')).not.toBeInTheDocument();
});

    // Create (POST) Feature (AdminPortal.jsx)
    it('adds a new coffee via POST request when submitting the Admin form', async () => {
        const user = userEvent.setup();
        const newCoffee = {
            id: 3, 
            name: 'Ethiopian Yirgacheffe',
            description: 'Floral and citrus notes',
            origin: 'Ethiopia',
            price: 19.0
        };

        render(<App />);
        await screen.findByRole('heading', { name: /Welcome to Coffee R Us/i });
        await user.click(screen.getByRole('link', { name: /Admin Portal/i }));
        
        global.fetch.mockImplementationOnce(() =>
        Promise.resolve({
            ok: true,
            json: () => Promise.resolve(newCoffee),
        })
    );

    await user.type(screen.getByPlaceholderText('Coffee Name'), newCoffee.name);
    await user.type(
        screen.getByPlaceholderText('Description'),
        newCoffee.description
    );
    await user.type(screen.getByPlaceholderText('Origin'), newCoffee.origin);
    await user.type(
        screen.getByPlaceholderText('Price'),
        String(newCoffee.price)
    );

    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Ethiopian Yirgacheffe')).toBeInTheDocument();
    });

    // update (PATCH) & Delete (DELETE) Feature (AdminPortal.jsx)
    it('updates a coffee price on blur (PATCH) and dlelete a coffee on click (DELETE)', async () => {
        const user = userEvent.setup();
        render(<App />);

        await screen.findByRole('heading', { name: /Welcome to Coffee R Us/i });
        await user.click(screen.getByRole('link', { name: /Admin Portal/i }));

        expect(await screen.findByText('Espresso')).toBeInTheDocument();

    // Mock PATCH response triggered when price input blurs
    global.fetch.mockImplementationOnce(() =>
    Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ ...mockCoffees[0], price: 22.5 }),
    })
);

    const espressoPriceInput = screen.getByLabelText('Price for Espresso');
    await user.clear(espressoPriceInput);
    await user.type(espressoPriceInput, '22.50');
    fireEvent.blur(espressoPriceInput); // Triggers onBlur -> onUpdateCoffee
    
    await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('1'),
            expect.objectContaining({
                method: 'PATCH',
                body: JSON.stringify({ price: 22.5 }),               
            })
        );
    });
    
    // Mock DELETE response triggered by Delete button
    global.fetch.mockImplementationOnce(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
);

const deleteButtons = screen.getAllByRole('button', { name: 'Delete' });
await user.click(deleteButtons[0]);

await waitFor(() => {
    expect(screen.queryByText('Espresso')).not.toBeInTheDocument();
});
    });
});