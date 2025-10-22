# PayFlex - Whop Payment Integration

A minimal, polished Whop app that simplifies payments for Whop sellers. PayFlex provides an easy-to-use interface for managing multiple payment methods and processing transactions.

## Features

- **Multiple Payment Methods**: Connect and manage Stripe, PayPal, and Cryptocurrency payments
- **Merchant Dashboard**: Toggle payment methods on/off, view connection status
- **Checkout Flow**: Clean, modern checkout experience with payment method selection
- **Mock API Integration**: Simulated payment processing for testing and development
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with TailwindCSS and shadcn/ui components

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd payflex-whop-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update the environment variables in `.env.local`:
```env
NEXT_PUBLIC_WHOP_CLIENT_ID=your_whop_client_id
STRIPE_API_KEY=sk_test_xxx
PAYPAL_CLIENT_ID=sb-xxx
CRYPTO_API_KEY=crypto_api_key_xxx
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
payflex-whop-app/
├── app/
│   ├── api/mock/          # Mock API endpoints
│   ├── dashboard/         # Merchant dashboard
│   ├── checkout/          # Checkout flow
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── PaymentSelector.tsx
│   ├── ConnectButton.tsx
│   └── PaymentSuccess.tsx
├── lib/
│   ├── payments/          # Payment service integrations
│   └── utils.ts           # Utility functions
└── README.md
```

## Usage

### Landing Page
- Clean, modern landing page with feature highlights
- Call-to-action buttons to dashboard and demo checkout
- Responsive design with smooth animations

### Merchant Dashboard
- Connect/disconnect payment methods
- Toggle payment methods on/off
- View connection status and statistics
- Quick access to checkout testing

### Checkout Flow
- Product summary display
- Payment method selection
- Secure payment processing simulation
- Success page with order confirmation

## API Endpoints

### Mock Payment APIs

- `POST /api/mock/stripe` - Process Stripe payments
- `POST /api/mock/paypal` - Process PayPal payments  
- `POST /api/mock/crypto` - Process cryptocurrency payments

Each endpoint accepts:
```json
{
  "amount": 29.99,
  "currency": "USD",
  "method": "stripe"
}
```

And returns:
```json
{
  "success": true,
  "orderId": "PF-1234567890-ABC123",
  "gateway": "Stripe",
  "amount": 29.99,
  "currency": "USD",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on every push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_WHOP_CLIENT_ID` | Whop application client ID | Yes |
| `STRIPE_API_KEY` | Stripe secret API key | Yes |
| `PAYPAL_CLIENT_ID` | PayPal application client ID | Yes |
| `CRYPTO_API_KEY` | Cryptocurrency payment provider API key | Yes |
| `NEXT_PUBLIC_APP_URL` | Application URL for callbacks | Yes |

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting (recommended)
- TailwindCSS for styling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## Screenshots

*Screenshots will be added here showing the landing page, dashboard, and checkout flow*

---

Built with ❤️ for Whop sellers