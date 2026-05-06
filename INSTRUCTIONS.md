# Online Voting Website - Setup Instructions

## Overview

This is a complete online voting website built with Next.js that allows users to create polls, share them via QR codes, and view real-time results. All data is stored in the browser's localStorage, making it a zero-backend solution.

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Installation

1. **Clone or download the project**
   ```bash
   cd claude_code101
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Development

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **Development features**
   - Hot reload on file changes
   - TypeScript type checking
   - Tailwind CSS with JIT compilation

## Building for Production

1. **Create production build**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## Project Structure

```
claude_code101/
├── src/
│   ├── app/                      # Next.js app router pages
│   │   ├── layout.tsx           # Root layout with header/footer
│   │   ├── page.tsx             # Home page (create poll)
│   │   ├── poll/[id]/page.tsx   # Voting page
│   │   └── results/[id]/page.tsx # Results page
│   ├── components/               # React components
│   │   ├── CreatePollForm.tsx   # Poll creation form
│   │   ├── VoteForm.tsx         # Voting interface
│   │   ├── ResultsDisplay.tsx   # Charts and results
│   │   ├── QRCodeDisplay.tsx    # QR code generator
│   │   ├── ShareButtons.tsx     # Share functionality
│   │   ├── PollPageClient.tsx   # Poll page client component
│   │   └── ResultsPageClient.tsx # Results page client component
│   ├── lib/                     # Business logic
│   │   ├── storage.ts          # localStorage operations
│   │   ├── pollManager.ts      # Poll CRUD
│   │   ├── voteManager.ts      # Vote handling
│   │   └── utils.ts            # Helper functions
│   └── types/                   # TypeScript types
│       └── index.ts            # Interface definitions
├── public/                      # Static assets
├── package.json                 # Dependencies
├── next.config.ts              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS config
└── tsconfig.json               # TypeScript config
```

## How It Works

### Data Storage

All data is stored in the browser's localStorage:
- **polls**: Array of all created polls
- **userVotes**: Record of which polls the user has voted on

### Creating a Poll

1. Enter a question
2. Add at least 2 options
3. Click "Create Poll"
4. Get a shareable URL and QR code

### Voting

1. Open poll URL or scan QR code
2. Select an option
3. Click "Submit Vote"
4. View results automatically

### Viewing Results

- Real-time chart visualization
- Percentage breakdowns
- Vote counts per option
- Auto-refresh every 5 seconds

## Features

✅ Create unlimited polls
✅ Share via URL or QR code
✅ One vote per browser (localStorage)
✅ Real-time results with charts
✅ Mobile-responsive design
✅ No backend required
✅ No user accounts needed
✅ Works offline after first load

## Limitations

- Data is stored per browser (clearing browser data deletes polls)
- One vote per poll per browser
- No cross-device synchronization
- Polls are not password-protected
- No poll expiration or deletion features

## Customization

### Changing Colors

Edit the color classes in components:
- Primary: `bg-blue-600`, `text-blue-600`
- Success: `bg-green-600`
- Warning: `bg-yellow-50`
- Error: `bg-red-100`

### Chart Colors

Modify the `COLORS` array in `src/components/ResultsDisplay.tsx`:
```typescript
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
```

### Auto-refresh Interval

Change the interval in `ResultsDisplay.tsx`:
```typescript
setInterval(() => {
  loadResults();
}, 5000); // Change 5000 to desired milliseconds
```

## Troubleshooting

### Polls not saving
- Check browser localStorage is enabled
- Try a different browser
- Clear site data and try again

### QR code not working
- Ensure the URL is accessible
- Check the poll ID is correct
- Try generating a new poll

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Check Next.js documentation
4. Review localStorage browser compatibility

## Next Steps

Consider adding:
- Backend database for persistence
- User authentication
- Poll expiration dates
- Multiple choice voting
- Results export (CSV/PDF)
- Custom poll URLs
- Poll categories
- Comment sections
