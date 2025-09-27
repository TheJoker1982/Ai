# Bitcoin AI Assistant Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from **Linear** (productivity focus) and **GitHub** (developer tools) for the technical interface, with subtle **Bitcoin/crypto aesthetic** influences for brand identity.

## Core Design Elements

### Color Palette
**Dark Mode Primary** (default):
- Background: 12 8% 8% (deep charcoal)
- Surface: 30 6% 12% (warm dark gray)
- Primary: 45 100% 55% (Bitcoin orange)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 70% (muted gray)
- Success: 120 60% 50% (crypto green)
- Warning: 30 100% 60% (amber)

**Light Mode Secondary**:
- Background: 0 0% 98% (off white)
- Surface: 0 0% 100% (pure white)
- Primary: 25 100% 45% (darker Bitcoin orange)
- Text Primary: 0 0% 12% (near black)

### Typography
- **Primary**: Inter (clean, technical readability)
- **Monospace**: JetBrains Mono (code, addresses, hashes)
- Hierarchy: text-xs to text-2xl, font-weights 400-600

### Layout System
**Tailwind Spacing**: Consistent use of units 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, m-2
- Standard spacing: p-4, gap-4
- Section spacing: py-8, my-8
- Major sections: py-12, my-16

### Component Library

**Navigation**:
- Fixed sidebar with crypto tool categories
- Mobile: Collapsible hamburger menu
- Quick access toolbar for frequently used functions

**Core Components**:
- **Analysis Cards**: Dark surfaces with subtle borders, crypto data display
- **Transaction Viewer**: Monospace font, collapsible input/output sections
- **AI Chat Interface**: Terminal-inspired with Bitcoin orange accent
- **Tool Panels**: Tabbed interfaces for different crypto operations
- **Status Indicators**: Color-coded for blockchain states (confirmed/pending/failed)

**Data Visualization**:
- **Address Trees**: Hierarchical wallet visualization
- **Transaction Graphs**: Network-style connection displays
- **Key Derivation Paths**: Mathematical pathway representations

### Mobile Responsiveness
- **PWA Design**: App-like experience with offline capabilities
- **Touch Targets**: Minimum 44px for crypto tools and buttons
- **Swipe Navigation**: Between analysis views and tool sections
- **Collapsible Panels**: Stack vertically on mobile, side-by-side on desktop

### Interaction Patterns
- **Progressive Disclosure**: Complex crypto operations revealed step-by-step
- **Contextual Help**: Inline explanations for technical Bitcoin concepts
- **Real-time Feedback**: Live validation for addresses, keys, and transactions
- **Minimal Animations**: Subtle transitions for panel states and loading indicators

### Specialized Features
- **Crypto Input Fields**: Validation styling for Bitcoin addresses and private keys
- **Multi-signature Builders**: Visual constructor interface
- **Blockchain Explorer Integration**: Embedded transaction lookup
- **Mathematical Operations**: Calculator-style interface for derivations

The design emphasizes **functional clarity** over visual flourishes, ensuring crypto professionals can efficiently access deep Bitcoin knowledge and perform complex operations in a clean, distraction-free environment.