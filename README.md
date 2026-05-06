# VotePoll - Online Voting Website

A modern, responsive online voting platform built with Next.js 14, TypeScript, and Tailwind CSS. Create polls, share via QR codes, and view real-time results - all without needing a backend!

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

✨ **Easy Poll Creation** - Create polls with multiple options in seconds
📱 **QR Code Sharing** - Generate QR codes for easy mobile access
📊 **Real-time Results** - View live results with beautiful charts
🎨 **Responsive Design** - Works perfectly on desktop and mobile
💾 **No Backend Required** - All data stored in browser localStorage
🚀 **Zero Setup** - No database, no authentication, just works
⚡ **Fast & Lightweight** - Built with modern web technologies

## Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/voting-app.git
cd voting-app

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## How to Use

### Creating a Poll

1. Visit the home page
2. Enter your poll question
3. Add at least 2 options (you can add more)
4. Click "Create Poll"
5. Share the generated link or QR code

### Voting

1. Open the poll URL or scan the QR code
2. Select your preferred option
3. Click "Submit Vote"
4. View the results automatically

### Viewing Results

- Results update automatically every 5 seconds
- See percentage breakdowns
- View vote counts per option
- Beautiful bar chart visualization

## Technology Stack

- **Framework:** [Next.js 14](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Charts:** [Recharts](https://recharts.org/)
- **QR Codes:** [qrcode.react](https://www.npmjs.com/package/qrcode.react)
- **IDs:** [nanoid](https://github.com/ai/nanoid)

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── poll/[id]/         # Poll voting page
│   └── results/[id]/      # Results page
├── components/            # React components
│   ├── CreatePollForm.tsx
│   ├── VoteForm.tsx
│   ├── ResultsDisplay.tsx
│   ├── QRCodeDisplay.tsx
│   └── ShareButtons.tsx
├── lib/                   # Business logic
│   ├── storage.ts        # localStorage utilities
│   ├── pollManager.ts    # Poll CRUD operations
│   ├── voteManager.ts    # Vote handling
│   └── utils.ts          # Helper functions
└── types/                 # TypeScript interfaces
    └── index.ts
```

## Data Storage

All data is stored in the browser's localStorage:

- **polls** - Array of all created polls
- **userVotes** - Record of which polls the user has voted on

### Data Schema

```typescript
interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: string;
  totalVotes: number;
}

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

interface UserVoteRecord {
  [pollId: string]: {
    optionId: string;
    timestamp: string;
  };
}
```

## Deployment

See [DEPLOY.md](./DEPLOY.md) for detailed deployment instructions for:

- Vercel (Recommended)
- Netlify
- Railway
- Render
- DigitalOcean
- AWS Amplify
- Docker
- Self-hosted VPS

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/voting-app)

## Configuration

### Customizing Colors

Edit Tailwind classes in components:

```tsx
// Primary color
className="bg-blue-600 hover:bg-blue-700"

// Success color
className="bg-green-600"
```

### Chart Colors

Modify `COLORS` array in `src/components/ResultsDisplay.tsx`:

```typescript
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
```

### Auto-refresh Interval

Change in `ResultsDisplay.tsx`:

```typescript
setInterval(() => {
  loadResults();
}, 5000); // milliseconds
```

## Limitations

- Data stored per browser (not synced across devices)
- One vote per poll per browser
- Polls cannot be deleted or edited
- No user authentication
- No backend persistence

## Future Enhancements

- [ ] Backend database integration
- [ ] User authentication
- [ ] Poll expiration dates
- [ ] Multiple choice voting
- [ ] Results export (CSV/PDF)
- [ ] Custom poll URLs
- [ ] Poll categories
- [ ] Comment sections
- [ ] Admin dashboard

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Next.js](https://nextjs.org/) team for the amazing framework
- [Vercel](https://vercel.com/) for hosting platform
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Recharts](https://recharts.org/) for chart components

## Support

For detailed setup and usage instructions, see:
- [INSTRUCTIONS.md](./INSTRUCTIONS.md) - Setup and usage guide
- [DEPLOY.md](./DEPLOY.md) - Deployment guide

## Screenshots

### Home Page
Create polls with custom questions and options

### Poll Page
Clean voting interface with QR code sharing

### Results Page
Real-time results with interactive charts

---

Made with ❤️ using Next.js
